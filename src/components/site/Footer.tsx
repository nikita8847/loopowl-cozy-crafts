import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A cozy little crochet studio making handmade things for everyday life.
            </p>
            <a
              href="https://www.instagram.com/loopowl.in/"
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm transition-colors hover:bg-blush/50"
            >
              <Instagram className="h-4 w-4" />
              @loopowl.in
            </a>
          </div>

          <FooterCol
            title="Shop"
            links={[
              { label: "All Products", to: "/shop" },
              { label: "Categories", to: "/categories" },
              { label: "Deals", to: "/deals" },
              { label: "DIY Kits", to: "/diy-kits" },
            ]}
          />
          <FooterCol
            title="Customer Support"
            links={[
              { label: "Contact Us", to: "/contact" },
              { label: "Shipping Information", to: "/policies" },
              { label: "Returns & Refunds", to: "/policies" },
              { label: "FAQs", to: "/contact" },
            ]}
          />
          <FooterCol
            title="LoopOwl"
            links={[
              { label: "About Us", to: "/about" },
              { label: "Founder Story", to: "/about" },
              { label: "Stories", to: "/stories" },
              { label: "Tutorials", to: "/tutorials" },
            ]}
          />
          <FooterCol
            title="Legal"
            links={[
              { label: "Privacy Policy", to: "/policies" },
              { label: "Terms & Conditions", to: "/policies" },
              { label: "Shipping Policy", to: "/policies" },
              { label: "Refund Policy", to: "/policies" },
            ]}
          />
        </div>

        <div className="stitch-divider my-10" />

        <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
          <p>Made by hand. Made with love. Made for you.</p>
          <p>© {new Date().getFullYear()} LoopOwl. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold tracking-wide">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l, i) => (
          <li key={`${l.to}-${i}`}>
            <Link
              to={l.to}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
