import { Link } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.5L6.3 22H3.2l7.3-8.4L2.4 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L7.3 3.8H5.5L17.8 20Z" />
    </svg>
  );
}

/** Deliberately minimal single-bar footer. */
export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link to="/privacy" className="text-sm text-muted-foreground hover:text-ink">
            Privacy policy
          </Link>
          <Link to="/terms" className="text-sm text-muted-foreground hover:text-ink">
            Terms of service
          </Link>
          <Link to="/privacy-choices" className="text-sm text-muted-foreground hover:text-ink">
            Your privacy choices
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Jarvis on LinkedIn"
            className="text-muted-foreground hover:text-ink"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Jarvis on X"
            className="text-muted-foreground hover:text-ink"
          >
            <XIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
