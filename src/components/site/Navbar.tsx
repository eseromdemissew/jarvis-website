import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

type MenuItem = { label: string; to: string };

const MENUS: { label: string; items: MenuItem[] }[] = [
  {
    label: "Product",
    items: [
      { label: "Overview", to: "/product" },
      { label: "Jarvis Desktop", to: "/product/desktop" },
      { label: "Jarvis Mobile", to: "/product/mobile" },
      { label: "Jarvis CLI", to: "/product/cli" },
      { label: "API", to: "/product/api" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { label: "For Individuals", to: "/solutions/individuals" },
      { label: "For Families", to: "/solutions/families" },
      { label: "For Teams", to: "/solutions/teams" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Docs", to: "/docs" },
      { label: "Blog", to: "/blog" },
      { label: "Changelog", to: "/changelog" },
      { label: "Community", to: "/community" },
      { label: "Status", to: "/status" },
    ],
  },
];

function Dropdown({ label, items }: { label: string; items: MenuItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {label}
        <ChevronDown className="size-3.5" aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 top-full z-50 w-56 pt-2"
          >
            <ul className="rounded-xl border border-hairline bg-surface p-1.5 shadow-[0_12px_32px_-12px_oklch(0_0_0/18%)]">
              {items.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-accent hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="container-page flex h-16 items-center justify-between gap-6"
      >
        <div className="flex items-center gap-6">
          <Logo />
          <div className="hidden items-center gap-1 lg:flex">
            {MENUS.map((m) => (
              <Dropdown key={m.label} {...m} />
            ))}
            <Link
              to="/customers"
              className="rounded-md px-2 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
            >
              Customers
            </Link>
            <Link
              to="/pricing"
              className="rounded-md px-2 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
            >
              Pricing
            </Link>
          </div>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="outline" size="sm">
            <Link to="/demo">Get a Demo</Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link to="/download">Download</Link>
          </Button>
          <Link
            to="/contact"
            className="px-2 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            Contact
          </Link>
          <Button asChild size="sm">
            <Link to="/try">Try Jarvis</Link>
          </Button>
        </div>

        <button
          type="button"
          className="lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-hairline bg-surface lg:hidden"
          >
            <div className="container-page space-y-5 py-6">
              {MENUS.map((m) => (
                <div key={m.label}>
                  <p className="eyebrow mb-2">{m.label}</p>
                  <ul className="space-y-1">
                    {m.items.map((i) => (
                      <li key={i.to}>
                        <Link
                          to={i.to}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1 text-sm text-ink"
                        >
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="flex flex-col gap-1">
                <Link to="/customers" onClick={() => setMobileOpen(false)} className="py-1 text-sm">
                  Customers
                </Link>
                <Link to="/pricing" onClick={() => setMobileOpen(false)} className="py-1 text-sm">
                  Pricing
                </Link>
                <Link to="/contact" onClick={() => setMobileOpen(false)} className="py-1 text-sm">
                  Contact
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <Link to="/try" onClick={() => setMobileOpen(false)}>
                    Try Jarvis
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link to="/demo" onClick={() => setMobileOpen(false)}>
                    Get a Demo
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/download" onClick={() => setMobileOpen(false)}>
                    Download
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
