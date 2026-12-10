# Minyo — first edition

Mobile-first React storefront and Django catalog API for the initial Minyo
concept. The current catalog and prices are illustrative demo content only.
This build does not accept orders or payments and is not ready for production.

## Project layout

```text
backend/               Django project: settings, root URLs, WSGI entry point
catalog/               Django app: Product model, admin and the JSON API
index.html             Vite entry page
src/
  main.jsx             Mounts the React app and loads the styles
  store/
    App.jsx            Owns the shared state and picks the page to show
    components/        The pages (HomePage, ShopPage) and their parts
    hooks/             Stateful logic: catalog loading, cart, language, route
    catalog.js         Product helpers: categories, filtering, price format
    routes.js          Page addresses, e.g. #/shop/serum
    translations.js    Interface copy in English, Russian and Kazakh
    products.js        Demo catalog, shown until the API returns products
    links.js           Contact and social links (placeholders)
  styles/              One stylesheet per section, imported by index.css
scripts/
  figma-export.mjs     Renders each screen to standalone HTML for Figma
  share.mjs            Shares a build of the site through a Cloudflare tunnel
```

## Run locally

### Storefront

```sh
npm install
npm run dev
```

Vite serves the storefront at `http://localhost:5173` and proxies `/api` to
Django at `http://127.0.0.1:8000`.

### Django API

Create and activate a virtual environment, then install the backend packages:

```sh
python -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python manage.py migrate
.venv/bin/python manage.py createsuperuser
.venv/bin/python manage.py runserver
```

The API health check is at `/api/health/`; products are at `/api/products/`.
The Django admin is at `/admin/`. The project uses SQLite by default for local
development. Set `DATABASE_URL` to a PostgreSQL connection string for
PostgreSQL. Set `REDIS_URL` to enable Redis-backed catalog caching; local
development otherwise uses Django's in-memory cache. Copy `.env.example` to
`.env` and export its values in your shell before starting Django.

## Share a preview over the internet

```sh
npm run share
```

This prints a temporary public address (`https://….trycloudflare.com`) that
shows the storefront running on this machine, through a Cloudflare quick
tunnel. It needs [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/)
installed, but no Cloudflare account and no hosting.

- Anyone with the link can see the site. The link stops working when the
  command is stopped (Ctrl+C), and each run gets a new one.
- Visitors get a build of the site that is redone whenever a source file
  changes, so reloading the link shows the latest work.
- If Django is running, the catalog API under `/api` is reachable through the
  link too. The admin is not.

Do not point a tunnel at the dev server (`npm run dev`) instead: it serves any
file in the project folder to whoever asks, including the local database.

## Hosting on GitHub Pages

Every push to `main` builds the storefront and publishes it to GitHub Pages,
through the workflow in `.github/workflows/deploy-pages.yml`. The address is
shown in the repository under Settings → Pages, normally
`https://horeca-partners.github.io/TheMinyo/`.

One-time setup: in the repository on GitHub, open Settings → Pages and, under
"Build and deployment", set Source to "GitHub Actions". With "Deploy from a
branch" GitHub first publishes the repository's files as they are after every
push, and the workflow then publishes the storefront over them: the site shows
a blank page for a few seconds and every file in the repository is briefly
reachable at the site's address.

- The published site is public. Anyone with the address can open it.
- Only the storefront is published. Pages serves static files, so there is no
  Django API there and the site shows the demo catalog.

## Import into Figma

```sh
npm run figma:export
```

This writes one standalone HTML file per screen to `figma-export/en/`:

| File                                    | Screen                                |
| --------------------------------------- | ------------------------------------- |
| `home.html`                             | The home page                         |
| `shop.html`                             | One category's shop page              |
| `search.html`, `search-no-results.html` | Search open, with and without matches |
| `mobile-menu.html`                      | Navigation drawer (phone widths)      |
| `bag.html`, `bag-empty.html`            | Bag drawer, with items and empty      |
| `product.html`, `product-sold-out.html` | Product details dialog                |

Each file has its styles, images and fonts embedded and contains no
JavaScript, so it looks the same wherever it is opened. The layout still
follows the viewport: import at 1440px for desktop and 390px for phone. The
screens show the demo catalog from `src/store/products.js`.

Options go after `--`:

- `--lang=en,ru,kk` exports other languages, each to its own folder.
- `--remote-assets` links images and fonts instead of embedding them. Files
  shrink from about 2 MB to about 50 KB, but whatever imports them then needs
  network access.

To bring the screens into Figma, use one of:

- **Figma's MCP server**, from Claude Code or another supported client. Ask
  the agent to convert a file with `html_to_figma`, or start `npm run dev` and
  ask it to capture the running site ("code to canvas").
- **The html.to.design plugin.** Drop a file on its File tab and choose the
  viewports.
- **A capture extension** (Figma's or html.to.design's), on a file opened in
  the browser or on the running site.

`figma-export/` is generated and not committed. Run the command again after
changing the storefront.

## First-edition scope

- Home page with shop-by-category cards and the full list of pieces, a shop
  page per category, search, product details, availability, and KZT display.
  Categories are taken from the catalog: a product in a new category adds its
  card, link and shop page.
- Responsive layout, English/Russian/Kazakh interface copy, persistent browser
  cart, and a checkout preview.
- Django product model, read-only catalog/health endpoints, product admin, and
  optional PostgreSQL/Redis configuration.

## Before accepting real customers

- Replace all sample listings, imagery, prices, and copy with verified supplier
  data and authorized product photos.
- Integrate a Kazakhstan-supported payment provider and delivery workflow.
- Implement server-side customer accounts, persisted carts, orders, staff
  permissions, and transactional checkout.
- Confirm product import/compliance, consumer return/refund policy, privacy,
  tax, and operational requirements with qualified local professionals.
- Configure production secrets, HTTPS, backups, monitoring, rate limits, and
  deployment-specific security settings.

The checkout button is presentation-only. Contact/social links are
placeholders until official accounts and support details are set.
