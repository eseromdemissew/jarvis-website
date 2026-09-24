import { Link } from "@tanstack/react-router";

const LINKS = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/privacy", label: "Privacy policy" },
  { to: "/terms", label: "Terms of service" },
  { to: "/disclaimer", label: "Disclaimer" },
  { to: "/privacy-choices", label: "Your privacy choices" },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Jarvis · Built by{" "}
          <a
            href="https://eserom.vercel.app"
            target="_blank"
            rel="noreferrer noopener"
            className="font-medium text-ink underline-offset-4 hover:underline"
          >
            Eserom Demissew
          </a>
        </p>
      </div>
    </footer>
  );
}
