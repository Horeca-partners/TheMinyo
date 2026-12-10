// Shares the storefront over the internet through a Cloudflare quick tunnel:
// a temporary public address that forwards to this machine. No Cloudflare
// account and no hosting are involved; the link stops working when this
// script stops.
//
//   npm run share
//
// Visitors get the built site, served by `vite preview`, and not the dev
// server. The dev server hands out any file in the project folder to whoever
// asks for it (the local database included); a build holds only the site.
// The build is redone whenever a source file changes, so reloading the shared
// link shows the latest work.
//
// Requires `cloudflared` to be installed:
// https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/
import { spawn } from "node:child_process";
import { build, preview } from "vite";

const PORT = 4173;
const TUNNEL_URL = /https:\/\/[a-z0-9-]+\.trycloudflare\.com/;

// Builds the site, then keeps rebuilding as files change. Resolves once the
// first build is on disk.
async function buildAndWatch() {
  const watcher = await build({ build: { watch: {} }, logLevel: "warn" });

  await new Promise((resolve, reject) => {
    let firstBuild = true;
    watcher.on("event", (event) => {
      if (event.code === "ERROR") {
        console.error(`Build failed: ${event.error.message}`);
        if (firstBuild) reject(event.error);
      }
      if (event.code === "END") {
        if (firstBuild) resolve();
        else console.log("Rebuilt. Reload the shared link to see the change.");
        firstBuild = false;
      }
    });
  });

  return watcher;
}

// Starts the tunnel and resolves with its public address.
function openTunnel() {
  // The preview server only answers requests addressed to localhost, so the
  // tunnel presents itself to it under that name.
  const tunnel = spawn(
    "cloudflared",
    [
      "tunnel",
      "--url",
      `http://127.0.0.1:${PORT}`,
      "--http-host-header",
      "localhost",
      "--no-autoupdate",
    ],
    { stdio: ["ignore", "pipe", "pipe"] },
  );

  const address = new Promise((resolve, reject) => {
    const lookForAddress = (chunk) => {
      const match = String(chunk).match(TUNNEL_URL);
      if (match) resolve(match[0]);
    };
    tunnel.stdout.on("data", lookForAddress);
    tunnel.stderr.on("data", lookForAddress);
    tunnel.on("error", (error) => {
      reject(
        error.code === "ENOENT"
          ? new Error("cloudflared is not installed or not on the PATH.")
          : error,
      );
    });
    tunnel.on("exit", (code) => {
      reject(new Error(`cloudflared stopped (exit code ${code}).`));
    });
  });

  return { tunnel, address };
}

async function main() {
  console.log("Building the site...");
  const watcher = await buildAndWatch();
  const server = await preview({
    // 127.0.0.1 rather than "localhost", which can mean IPv6 only.
    preview: { port: PORT, strictPort: true, host: "127.0.0.1" },
  });
  const { tunnel, address } = openTunnel();

  let stopping = false;
  const stop = async (exitCode) => {
    if (stopping) return;
    stopping = true;
    tunnel.kill();
    await watcher.close();
    await server.close();
    process.exit(exitCode);
  };
  process.on("SIGINT", () => stop(0));
  process.on("SIGTERM", () => stop(0));
  tunnel.on("exit", () => {
    if (!stopping) console.error("The tunnel closed.");
    stop(1);
  });

  try {
    const url = await address;
    console.log(`\nShared at: ${url}\n`);
    console.log("Anyone with this link can see the site until you stop");
    console.log("this command (Ctrl+C). The link changes on every run.");
  } catch (error) {
    console.error(error.message);
    await stop(1);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
