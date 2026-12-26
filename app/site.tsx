import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { email } from "./contact";

export function Brand({ href = "#top" }: { href?: string }) {
  return (
    <a href={href} className="brand" aria-label="Gateleaf home">
      <svg viewBox="0 0 42 42" aria-hidden>
        <path d="M2 22 40 2 28 39 19 26 34 9 15 24Z" fill="currentColor" />
        <path d="M15 28C9 28 6 31 4 38c7 0 11-3 11-10Z" fill="#ca4a24" />
      </svg>
      Gateleaf
    </a>
  );
}

// Who runs Gateleaf, shown on every page above the footer.
export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about-inner">
        <div>
          <span className="kicker">
            <span className="dash" /> Who’s behind Gateleaf
          </span>
          <h2 id="about-title">
            Made by <em>Helion Studio.</em>
          </h2>
        </div>
        <div>
          <p>
            Gateleaf is made by <a href="https://helion.agency">Helion Studio</a>. Write to us with questions, corrections
            or a request to delete your data. Please leave passports and other personal documents out of your email.
          </p>
          <div className="about-links">
            <a href={"mailto:" + email} className="text-link">
              <Mail size={17} aria-hidden /> {email}
            </a>
            <a href="/privacy" className="text-link">
              Privacy policy <ArrowUpRight size={16} aria-hidden />
            </a>
            <a href="/terms" className="text-link">
              Terms of use <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ home = "#top" }: { home?: string }) {
  return (
    <footer className="wrap">
      <section className="trip-resources" aria-labelledby="trip-resources-title">
        <div>
          <h2 id="trip-resources-title">Japan trip planner and visa itinerary</h2>
          <p>Gateleaf helps you plan each day in Japan and check flight and hotel dates. The visa checklist covers self-funded adults with ordinary Indian passports applying for tourism through VFS New Delhi without a guarantor.</p>
        </div>
        <div>
          <h3>Plan your trip</h3>
          <Link href="/#sample">Check dates on a sample trip</Link>
          <Link href="/#groups">Plan a group trip</Link>
          <Link href="/#pricing">Compare planner subscriptions</Link>
        </div>
        <div>
          <h3>Prepare your paperwork</h3>
          <Link href="/guides/japan-visa-itinerary-example">See an example Schedule of Stay</Link>
          <a href="/sample-japan-visa-itinerary.pdf">Sample Japan visa itinerary (PDF)</a>
          <Link href="/#faq">Visa checklist questions</Link>
        </div>
      </section>
      <Brand href={home} />
      <span className="credit">
        A product of <a href="https://helion.agency">Helion Studio</a>
      </span>
      <nav aria-label="Legal and contact" className="footer-links">
        <a href="/privacy">Privacy</a>
        <span aria-hidden>·</span>
        <a href="/terms">Terms</a>
        <span aria-hidden>·</span>
        <a href="/terms#refunds">Refunds and cancellation</a>
        <span aria-hidden>·</span>
        <a href={"mailto:" + email}>Contact</a>
      </nav>
      <a href="#top" className="back">
        Back to top <ArrowUp size={16} aria-hidden />
      </a>
    </footer>
  );
}
