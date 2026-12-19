import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { headers } from "next/headers";
import Image from "next/image";
import { Access, Navigation } from "./actions";
import { email } from "./contact";
import { Inr } from "./money";
import { effectiveDate, effectiveDateTime } from "./legal";
import { About, Brand, SiteFooter } from "./site";
import { workspaceOrigin } from "./workspace";
import landscape from "../public/kawaguchi.webp";

export type LegalSection = { id: string; title: string; body: ReactNode };
export type LegalPoint = { icon: LucideIcon; title: string; text: string };

export const mail = (
  <a href={"mailto:" + email} className="inline-link">
    {email}
  </a>
);

// Shared frame for the privacy policy and terms. Rendering needs the request
// host for the workspace links, which also keeps the configured canonical URL a
// runtime setting, like the home page.
export async function LegalPage({
  kicker,
  title,
  emphasis,
  intro,
  points,
  sections,
}: {
  kicker: string;
  title: string;
  emphasis: string;
  intro: string;
  points: LegalPoint[];
  sections: LegalSection[];
}) {
  const app = workspaceOrigin((await headers()).get("host"), process.env.GATELEAF_APP_ORIGIN);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div id="top" className="cover legal-cover">
        <Image alt="" src={landscape} preload unoptimized className="landscape" />
        <header className="wrap">
          <Brand href="/" />
          <Navigation app={app} base="/" />
          <Access app={app} variant="nav" />
        </header>
        <div className="wrap legal-hero">
          <div className="kicker">
            <span className="dash" /> {kicker}
          </div>
          <h1>
            {title}
            <br />
            <em>{emphasis}</em>
          </h1>
          <p>{intro}</p>
          <p className="legal-date">
            Effective <time dateTime={effectiveDateTime}>{effectiveDate}</time>
          </p>
        </div>
      </div>
      <main id="main" className="wrap legal">
        <nav className="legal-toc" aria-label="On this page">
          <span>On this page</span>
          <ol role="list">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={"#" + section.id}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="legal-body">
          <section className="legal-summary" aria-labelledby="summary-title">
            <h2 id="summary-title">The short version</h2>
            <ul role="list">
              {points.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon aria-hidden />
                  <div>
                    <strong>{title}</strong>
                    <p>
                      <Inr>{text}</Inr>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={section.id + "-title"}>
              <h2 id={section.id + "-title"}>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </div>
      </main>
      <About />
      <SiteFooter home="/" />
    </>
  );
}
