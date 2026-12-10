// The THE MINYO® logotype, linking back to the top of the page.
export default function Wordmark({ className, ...linkProps }) {
  return (
    <a
      className={className ? `wordmark ${className}` : "wordmark"}
      href="#"
      {...linkProps}
    >
      THE MINYO<span>®</span>
    </a>
  );
}
