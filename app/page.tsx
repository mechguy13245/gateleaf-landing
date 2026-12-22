import type { ReactNode } from "react";
import { headers } from "next/headers";
import { discovery } from "./discovery";
import { workspaceOrigin } from "./workspace";
import Image from "next/image";
import {
  ArrowUpRight,
  CirclePlay,
  Info,
  Plus,
  Users,
  LockKeyhole,
  FileCheck2,
  Map as MapIcon,
  Plane,
} from "lucide-react";
import { Access, Navigation } from "./actions";
import { SampleTrip } from "./sample-trip";
import { PricingSection } from "./pricing-section";
import { lowestPrice } from "./pricing";
import { ItinerarySection } from "./itinerary";
import { About, Brand, SiteFooter } from "./site";
import { email } from "./contact";
import { aiService, checklistScope, sharedTrips } from "./legal";
import landscape from "../public/kawaguchi.webp";
import journey from "../public/journey.webp";

export function generateMetadata() {
  return discovery(process.env.GATELEAF_LANDING_ORIGIN).metadata;
}

const privacyLink = (
  <a href="/privacy" className="inline-link">
    privacy policy
  </a>
);

const questions = (available: boolean): [string, ReactNode][] => [
  [
    "Who is Gateleaf for?",
    "Anyone planning a Japan holiday can use the planner. " +
      checklistScope +
      " If you apply somewhere else, check the requirements with the Japanese embassy or consulate that covers where you live.",
  ],
  [
    "Can I try it with my own trip today?",
    available
      ? "Yes. Plan as a guest, add your own flight and hotel details, or make a checklist. Sign in to review documents with AI and to save your trip."
      : "Gateleaf is in preview. The sample trip uses fictional bookings so you can explore the checks without an account. Request early access to hear when you can try it with your own trip.",
  ],
  [
    "Does the AI book anything?",
    "No. The AI suggests ideas for each day of your trip. It doesn’t book anything or confirm prices, routes or opening times, so treat its plan as a starting point. Gateleaf only checks the flight and hotel details you add.",
  ],
  [
    "What does Gateleaf check?",
    "Gateleaf compares your flight dates, hotel nights and the daily plans in your Japan visa itinerary (Schedule of Stay). You can add insurance dates too. You’ll see the details behind each flag so you can check the source yourself.",
  ],
  [
    "What happens if my plans change?",
    "When you add an updated booking, Gateleaf compares it with the rest of your trip and shows you which dates or documents need another look. You decide what to update.",
  ],
  ["Will everyone in my group see my passport?", "No. " + sharedTrips],
  [
    "Does Gateleaf submit my visa or decide if I’m eligible?",
    "No. Gateleaf prepares a draft itinerary and checklist. You review them and submit your own application. Only the Japanese embassy or consulate decides on visas, so always check the latest requirements with the Embassy of Japan and VFS Global.",
  ],
  [
    "How are my documents handled?",
    available ? (
      <>
        Keep passports and bank records offline. When you choose AI review, the text or files you select are sent to{" "}
        {aiService}. Gateleaf saves the details you confirm, encrypted, and never stores the raw upload. Read the{" "}
        {privacyLink} for what is kept and for how long.
      </>
    ) : (
      <>
        The demo runs in your browser using sample data. It has no file uploads or tracking cookies. If you send an
        early access email, Helion receives your email address and message. You can ask us to remove them at any
        time. Read the {privacyLink} for how the app handles your trip.
      </>
    ),
  ],
];

const steps = [
  [
    "Plan with AI",
    "Describe your trip in a sentence. Gateleaf asks what’s missing, then suggests a day-by-day plan. These are ideas to edit, not bookings.",
  ],
  [
    "Check your dates",
    "Add your own flight and hotel details. Gateleaf compares them with your plan and flags nights without a hotel or dates that don’t match.",
  ],
  [
    "Print your papers",
    "Download a draft Japan visa itinerary (Schedule of Stay) and a checklist for VFS New Delhi. You review them and submit your own application.",
  ],
] as const;

function AirTrail() {
  return (
    <div className="air-trail" aria-hidden>
      <svg viewBox="0 0 300 150" fill="none">
        <path
          d="M6 140C72 128 141 72 106 58 66 41 64 145 172 85Q203 68 226 42T271 13"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
      </svg>
      <Plane size={39} fill="currentColor" strokeWidth={1.1} />
    </div>
  );
}

export default async function Home() {
  const app = workspaceOrigin((await headers()).get("host"), process.env.GATELEAF_APP_ORIGIN);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <main id="top">
        <div className="cover">
          <Image alt="" src={landscape} preload unoptimized className="landscape" />
          <header className="wrap">
            <Brand />
            <Navigation app={app} />
            <Access app={app} variant="nav" />
          </header>
          <div id="main" className="hero wrap">
            <div className="kicker hero-kicker">
              <span className="dash" />
              <span>
                Japan trip + visa papers <span className="sep">·</span>{" "}
                <span className="nowrap">for VFS New Delhi applicants</span>
              </span>
            </div>
            <h1>
              Plan Japan.
              <br />
              <em>Get your visa papers right.</em>
            </h1>
            <p>
              Get AI ideas for each day, check your own flight and hotel dates, and download a draft Japan visa
              itinerary (Schedule of Stay) and checklist.
            </p>
            <div className="ctas">
              <Access app={app} />
              <a className="sample-link" href="#sample">
                <CirclePlay size={23} strokeWidth={1.6} aria-hidden />
                Try a sample trip
              </a>
            </div>
            <p><a className="inline-link" href="/guides/japan-visa-itinerary-example">See a Japan visa itinerary example</a></p>
            <p className="hero-note">
              <span className="nowrap">Plans from {lowestPrice} a month</span>
              {app && (
                <>
                  {" · "}
                  <span className="nowrap">No bookings needed to start</span>
                </>
              )}
            </p>
          </div>
          <AirTrail />
        </div>

        <section id="how" className="wrap steps-section" aria-labelledby="steps-title">
          <div className="steps-head">
            <span className="kicker">
              <span className="dash" /> How it works
            </span>
            <h2 id="steps-title">
              Plan, check,
              <br />
              <em>then print.</em>
            </h2>
            <p>The fun part and the paperwork, in one trip.</p>
          </div>
          <ol className="steps" role="list">
            {steps.map(([title, text], index) => (
              <li key={title}>
                <span className="step-number" aria-hidden>
                  {index + 1}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className="steps-note">
            <Info size={16} aria-hidden />
            <span>Anyone can plan a Japan trip. {checklistScope}</span>
          </p>
        </section>

        <section className="wrap section demo" aria-labelledby="demo-title">
          <div className="demo-copy">
            <span className="kicker">
              <span className="dash" />
              Try the sample
            </span>
            <h2 id="demo-title">
              One flight changes.
              <br />
              <em>What else does?</em>
            </h2>
            <p>
              Say your flight to Tokyo lands a day earlier. Your hotel still expects you tomorrow, and
              your insurance hasn’t started.
            </p>
            <p>
              Try changing the arrival date on this sample trip. See what still matches and what needs a
              second look.
            </p>
            <div className="aside">
              <LockKeyhole size={15} aria-hidden /> Sample data only. No uploads required.
            </div>
          </div>
          <SampleTrip />
        </section>

        <ItinerarySection />

        <section id="groups" className="groups" aria-labelledby="group-title">
          <div className="wrap group-inner">
            <div className="print">
              <Image
                alt="A family watching Mount Fuji go by from their train window"
                src={journey}
                unoptimized
              />
            </div>
            <div className="group-copy">
              <span className="kicker">
                <span className="dash" />
                Couples, families &amp; groups
              </span>
              <h2 id="group-title">
                One trip.
                <br />
                <em>Everyone in sync.</em>
              </h2>
              <p>
                From a trip for two to a family holiday, keep everyone on the same plan without collecting
                passports in a group chat.
              </p>
              <ul>
                <li>
                  <Users aria-hidden />
                  Invite your travellers with a private link.
                </li>
                <li>
                  <MapIcon aria-hidden />
                  While you share, they see the plan, flights, hotels and itinerary.
                </li>
                <li>
                  <FileCheck2 aria-hidden />
                  Each person’s documents and checklist stay private.
                </li>
              </ul>
              <Access app={app} variant="light" />
            </div>
          </div>
        </section>

        <PricingSection app={app} />

        <section id="faq" className="wrap section faq" aria-labelledby="faq-title">
          <div>
            <span className="kicker">
              <span className="dash" /> FAQ
            </span>
            <h2 id="faq-title">
              Before you <em>go.</em>
            </h2>
            <a href={"mailto:" + email} className="text-link">
              Ask us a question <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
          <div className="questions">
            {questions(!!app).map(([question, answer]) => (
              <details key={question} name="questions">
                <summary>
                  {question}
                  <Plus size={20} aria-hidden />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <About />
      <SiteFooter />
    </>
  );
}
