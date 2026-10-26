import Link from "next/link";

// Ported from the design's shared footer. The newsletter form is wired in Interactions.tsx.
export default function Footer() {
  return (
  <footer className="sk-ft">
    <div className="sk-news">
      <div style={{ maxWidth: "560px" }}>
        <p className="sk-ey">
          Stay in the glow
        </p>
        <h2>
          Exclusive offers & wellness insights
        </h2>
        <p className="sk-p">
          New treatments, skin tips and members-only deals, delivered monthly.
        </p>
      </div>
      <form className="sk-sub">
        <label htmlFor="sk-email" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)" }}>
          Email address
        </label>
        <input id="sk-email" type="email" name="email" placeholder="Your email address" required />
        <button type="submit">
          {"Subscribe "}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </div>
    <div className="sk-cols">
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div>
          <Link className="sk-flogo" href="/v2" aria-label="Skins by Srishti, home">
            Skins
          </Link>
          <p className="sk-flogo-s">
            by Srishti
          </p>
        </div>
        <p className="sk-p">
          Advanced regenerative aesthetics and wellness — rooted in science, delivered with precision.
        </p>
        <p className="sk-quote">
          “Timeless beauty begins with wellness.”
        </p>
        <div className="sk-soc">
          <a href="https://www.instagram.com/skinsbysrishti/" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="4" y="4" width="16" height="16" rx="4.5" />
              <circle cx="12" cy="12" r="3.6" />
              <circle cx="16.8" cy="7.2" r=".6" fill="currentColor" />
            </svg>
          </a>
          <a href="https://www.youtube.com/@SkinsbySrishti" aria-label="YouTube">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="3" y="6" width="18" height="12" rx="3.5" />
              <path d="M10.5 9.5l4 2.5-4 2.5z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/company/skins-by-srishti/" aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-2 1.5-3 3-3s3 1 3 3v4" />
            </svg>
          </a>
          <a href="https://wa.me/919773579126" aria-label="WhatsApp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
            </svg>
          </a>
        </div>
      </div>
      <nav aria-label="Explore">
        <h3>
          Explore
        </h3>
        <ul>
          <li>
            <Link href="/v2">
              Home
            </Link>
          </li>
          <li>
            <Link href="/v2/founder">
              About Srishti
            </Link>
          </li>
          <li>
            <Link href="/v2/professional-journey">
              Professional journey
            </Link>
          </li>
          <li>
            <Link href="/v2/magazines">
              Magazines & press
            </Link>
          </li>
          <li>
            <Link href="/v2/science">
              Clinical science
            </Link>
          </li>
          <li>
            <Link href="/v2/transformations">
              Transformations
            </Link>
          </li>
          <li>
            <Link href="/v2/experiences">
              Client experiences
            </Link>
          </li>
          <li>
            <Link href="/v2/blog">
              Blog
            </Link>
          </li>
        </ul>
      </nav>
      <nav aria-label="Treatments">
        <h3>
          Treatments
        </h3>
        <ul>
          <li>
            <Link href="/v2/treatments?cat=wellness">
              Vegan stem cell IV drip
            </Link>
          </li>
          <li>
            <Link href="/v2/treatments?cat=skin">
              Face
            </Link>
          </li>
          <li>
            <Link href="/v2/treatments?cat=body">
              Body
            </Link>
          </li>
          <li>
            <Link href="/v2/treatments?cat=hair">
              Hair
            </Link>
          </li>
          <li>
            <Link href="/v2/treatments?cat=body">
              Non-invasive fat loss
            </Link>
          </li>
          <li>
            <Link href="/v2/treatments">
              All treatments
            </Link>
          </li>
        </ul>
      </nav>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <h3>
          Get in touch
        </h3>
        <a href="tel:+919773579126">
          +91 97735 79126
        </a>
        <a href="mailto:info@skinsbysrishti.com">
          info@skinsbysrishti.com
        </a>
        <a href="mailto:service@skinsbysrishti.com">
          service@skinsbysrishti.com
        </a>
        <p className="sk-p" style={{ fontSize: "15px" }}>
          At-home across Delhi · Noida · Gurgaon · Ghaziabad · Faridabad
        </p>
        <Link className="sk-fbtn" href="/v2/book-consultation">
          Reserve consultation
        </Link>
      </div>
    </div>
    <div className="sk-legal">
      <span>
        © {new Date().getFullYear()} Skins By Srishti
      </span>
      <nav aria-label="Legal">
        <Link href="/v2/privacy-policy">
          Privacy policy
        </Link>
        <Link href="/v2/terms-of-use">
          Terms of use
        </Link>
        <Link href="/v2/refund-policy">
          Refund policy
        </Link>
      </nav>
      <span>
        Made with care in India
      </span>
    </div>
  </footer>
  );
}
