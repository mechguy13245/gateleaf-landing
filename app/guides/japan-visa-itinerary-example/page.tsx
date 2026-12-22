import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../../site";
import { discovery } from "../../discovery";
import css from "./guide.module.css";

const description = "See a fictional three-day Japan Schedule of Stay with dates, activities, contacts and accommodation, and download the official itinerary form.";
const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Japan visa itinerary example",
  "description": "See a fictional three-day Japan Schedule of Stay with dates, activities, contacts and accommodation, and download the official itinerary form.",
  "datePublished": "2026-12-22",
  "author": {
    "@type": "Organization",
    "name": "Gateleaf"
  },
  "inLanguage": "en"
};

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const { metadata } = discovery(process.env.GATELEAF_LANDING_ORIGIN, "/guides/japan-visa-itinerary-example");
  return { ...metadata, description, openGraph: { ...metadata.openGraph, type: "article" } };
}

export default function Guide() {
  const canonical = discovery(process.env.GATELEAF_LANDING_ORIGIN, "/guides/japan-visa-itinerary-example").metadata.alternates?.canonical;

  return (
    <>
      <main className={css.page} id="main">
        <article>
          {canonical && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...article, url: canonical, mainEntityOfPage: canonical }) }} />
          )}
          <nav aria-label="Breadcrumb"><Link href="/">Gateleaf</Link> <span aria-hidden="true"> / </span> Guides</nav>
          <header>
            <h1>Japan visa itinerary example</h1>
            <p className={css.intro}>A Japan visa itinerary, often called a Schedule of Stay, sets out where you plan to be each day. The example below shows how to record arrival, sightseeing and departure on separate rows. Copy the structure and use your own travel information and the instructions from the office handling your application.</p>
            <p className={css.byline}>By Gateleaf · <time dateTime="2026-12-22">22 December 2026</time></p>
          </header>
          <h2>What goes in the Schedule of Stay?</h2>
          <p>The <a href="https://www.mofa.go.jp/j_info/visit/visa/pdfs/application5.pdf">Japanese Ministry of Foreign Affairs travel itinerary form</a> has fields for the date, activity, contact and accommodation. Use the <a href="https://www.mofa.go.jp/j_info/visit/visa/index.html">official visa information</a> to find the instructions for your place of application.</p>
          <div className={css.table} tabIndex={0} role="region" aria-label="Sample Schedule of Stay">
            <table>
              <caption>Fictional three-day Tokyo trip with contact placeholders</caption>
              <thead><tr><th scope="col">Date</th><th scope="col">Planned activity</th><th scope="col">Contact</th><th scope="col">Accommodation</th></tr></thead>
              <tbody>
                <tr><th scope="row">10 April</th><td>Arrive at Haneda Airport. Travel to Asakusa and check in.</td><td>Hotel telephone from the reservation</td><td>Hotel name and street address in Asakusa</td></tr>
                <tr><th scope="row">11 April</th><td>Visit Sensō-ji and Ueno Park. Return to the same hotel.</td><td>Same hotel telephone</td><td>Same hotel and address</td></tr>
                <tr><th scope="row">12 April</th><td>Check out and travel to Haneda Airport for departure.</td><td>Use the contact details requested by your form</td><td>Departure day</td></tr>
              </tbody>
            </table>
          </div>
          <h2>How do I check the dates?</h2>
          <p>Compare the first and last rows with your intended flights. For each overnight date, check that exactly one stay covers that night. If you move hotels, end the first stay and start the next on the same day. Add flight and accommodation details from your own records where the instructions request them.</p>
          <h2>Can I work from a printable example?</h2>
          <p><a href="/sample-japan-visa-itinerary.pdf">Download Gateleaf’s sample itinerary PDF</a> or <Link href="/#sample">try the sample trip</Link> to see how a booking date gap is presented. Gateleaf helps prepare a draft. Review it against the official form before submitting.</p>
        </article>
      </main>
      <SiteFooter home="/" />
    </>
  );
}
