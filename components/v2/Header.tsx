"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ABOUT = [
  { href: "/v2/founder", label: "Her journey" },
  { href: "/v2/professional-journey", label: "Professional journey" },
  { href: "/v2/magazines", label: "Magazines & press" },
];
const MAIN = [
  { href: "/v2/treatments", label: "Treatments" },
  { href: "/v2/science", label: "Science" },
  { href: "/v2/transformations", label: "Transformations" },
  { href: "/v2/experiences", label: "Experiences" },
  { href: "/v2/blog", label: "Blog" },
  { href: "/v2/contact", label: "Contact" },
];

const Arrow = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Header() {
  const path = usePathname() || "/v2";
  const active = (href: string) => path === href || path.startsWith(href + "/");
  const aboutActive = ABOUT.some((a) => active(a.href));
  const cur = (href: string) => (active(href) ? { "aria-current": "page" as const } : {});

  return (
    <header className="sk-hdr">
      <div className="sk-bar">
        <Link className="sk-logo" href="/v2" aria-label="Skins by Srishti, home">
          <span className="sk-logo-w">Skins</span>
          <span className="sk-logo-s">by Srishti</span>
        </Link>
        <nav className="sk-nav" aria-label="Main">
          <div className="sk-dd">
            <Link className={`sk-l${aboutActive ? " on" : ""}`} href="/v2/founder" aria-haspopup="true">
              About <Arrow />
            </Link>
            <div className="sk-ddp">
              {ABOUT.map((a) => (
                <Link key={a.href} className={active(a.href) ? "on" : ""} href={a.href} {...cur(a.href)}>{a.label}</Link>
              ))}
            </div>
          </div>
          {MAIN.map((l) => (
            <Link key={l.href} className={`sk-l${active(l.href) ? " on" : ""}`} href={l.href} {...cur(l.href)}>{l.label}</Link>
          ))}
        </nav>
        <div className="sk-act">
          <Link className="sk-btn" href="/v2/book-consultation">
            <span className="sk-long">Book a consultation</span>
            <span className="sk-short">Book now</span>
          </Link>
          {/* key on path: the menu closes after navigating */}
          <details className="sk-m" key={path}>
            <summary aria-label="Menu">
              <svg className="sk-b" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
              <svg className="sk-x" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </summary>
            <nav className="sk-mp" aria-label="Mobile">
              <Link className={`sk-ml${path === "/v2" ? " on" : ""}`} href="/v2">Home</Link>
              <Link className={`sk-ml${aboutActive ? " on" : ""}`} href="/v2/founder">About</Link>
              <div className="sk-msub">
                {ABOUT.map((a) => (
                  <Link key={a.href} className={active(a.href) ? "on" : ""} href={a.href}>{a.label}</Link>
                ))}
              </div>
              {MAIN.map((l) => (
                <Link key={l.href} className={`sk-ml${active(l.href) ? " on" : ""}`} href={l.href} {...cur(l.href)}>{l.label}</Link>
              ))}
              <div className="sk-mfoot">
                <Link className="sk-btn" href="/v2/book-consultation">Book a consultation</Link>
                <a className="sk-btn ghost" href="https://wa.me/919773579126">WhatsApp us</a>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
