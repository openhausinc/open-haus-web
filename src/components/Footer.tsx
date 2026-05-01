const links = [
  { label: "Buyers", href: "#buyers" },
  { label: "Agents", href: "#buyers" },
  { label: "FAQ", href: "#faq" },
  { label: "Early Access", href: "#early-access" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <p className="text-lg font-bold">Open Haus</p>
            <p className="mt-1 text-sm text-muted">Open doors. No pressure.</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-6">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-muted/70">
          Open Haus connects buyers with licensed local agents for showing
          appointments. Availability and access depend on property, listing
          rules, and agent confirmation.
        </p>
        <p className="mt-2 text-center text-xs text-muted/50">
          &copy; {new Date().getFullYear()} Open Haus. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
