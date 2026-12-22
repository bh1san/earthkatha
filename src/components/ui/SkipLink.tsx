export function SkipLink({ href = "#main-content", label = "Skip to main content" }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ek-ink focus:text-ek-cream focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-lg"
    >
      {label}
    </a>
  );
}
