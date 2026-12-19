import { headers } from "next/headers";
import { discovery } from "./discovery";
import { workspaceOrigin } from "./workspace";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowUp,
  CirclePlay,
  Plus,
  Plane,
  Users,
  LockKeyhole,
  FileCheck2,
  CalendarSync,
} from "lucide-react";
import { Access, Navigation } from "./actions";
import { SampleTrip } from "./sample-trip";
import { PricingSection } from "./pricing-section";
import { email } from "./contact";
import landscape from "../public/kawaguchi.webp";
import journey from "../public/journey.webp";

export function generateMetadata() {
  return discovery(process.env.GATELEAF_LANDING_ORIGIN).metadata;
}

const questions = (available: boolean) => [
  [
    "Can I check my own documents today?",
    available ? "Yes. Start with flight and hotel bookings, or make a checklist as a guest. The checklist is for self-funded adults with ordinary Indian passports applying for Japan tourism through New Delhi without a guarantor. Sign in for AI review and saved trips." : "Gateleaf is in preview. The sample trip uses fictional bookings so you can explore the checks without an account. Request early access to hear when you can try it with your own trip.",
  ],
  [
    "What does Gateleaf check?",
    "Gateleaf compares travel dates, hotel nights and daily plans in your Schedule of Stay. You can add insurance dates too. You’ll see the details behind each flag so you can check the source yourself.",
  ],
  [
    "What happens if my plans change?",
    "When you add an updated booking, Gateleaf will compare it with the rest of your trip and show you which dates or documents need another look. You decide what to update.",
  ],
  [
    "Will everyone in my group see my passport?",
    "The group view is designed to show progress only. Each traveler will review their own files privately and choose what to share with the organizer.",
  ],
  [
    "Does Gateleaf submit or approve visas?",
    "No. Gateleaf helps you prepare your paperwork. You review and submit your own application. Always confirm the latest requirements with the relevant embassy or immigration authority.",
  ],
  [
    "How are my documents handled?",
    available ? "The sample uses fictional bookings. In the workspace, keep passport and financial records offline. AI review sends the material you select to the named provider. Gateleaf saves confirmed details and excerpts, and discards the raw uploads." : "The demo runs in your browser using sample data. It has no file uploads or tracking cookies. If you send an early access email, Helion receives your email address and message. You can ask us to remove them at any time.",
  ],
];

function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Gateleaf home">
      <svg viewBox="0 0 42 42" aria-hidden>
        <path d="M2 22 40 2 28 39 19 26 34 9 15 24Z" fill="currentColor" />
        <path d="M15 28C9 28 6 31 4 38c7 0 11-3 11-10Z" fill="#ca4a24" />
      </svg>
      Gateleaf
    </a>
  );
}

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
            <div className="kicker">
              <span className="dash" /> Japan tourist visa · New Delhi
            </div>
            <h1>
              Your trip, minus
              <br />
              <em>the paperwork.</em>
            </h1>
            <p>
              Check your bookings, prepare a Schedule of Stay and keep track of paperwork for each traveler. For self-funded adults applying without a guarantor.
            </p>
            <div className="ctas">
              <Access app={app} />
              <a className="sample-link" href="#sample">
                <CirclePlay size={23} strokeWidth={1.6} aria-hidden />
                Try a sample trip
              </a>
            </div>
          </div>
          <AirTrail />
        </div>

        <section id="how" className="wrap section demo" aria-labelledby="how-title">
          <div className="demo-copy">
            <span className="kicker">
              <span className="dash" />
              How it works
            </span>
            <h2 id="how-title">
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
                Families &amp; groups
              </span>
              <h2 id="group-title">
                One trip.
                <br />
                <em>Everyone in sync.</em>
              </h2>
              <p>
                From a family holiday to a destination wedding, see who’s ready without collecting
                everyone’s passports in a group chat.
              </p>
              <ul>
                <li>
                  <Users aria-hidden />
                  Invite travelers with a shared trip link.
                </li>
                <li>
                  <FileCheck2 aria-hidden />
                  Keep each person’s documents private.
                </li>
                <li>
                  <CalendarSync aria-hidden />
                  See the progress each traveler chooses to share.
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
      <footer className="wrap">
        <Brand />
        <span>
          A product of <a href="https://helion.agency">Helion Studio</a>
        </span>
        <a href="#top" className="back">
          Back to top <ArrowUp size={16} aria-hidden />
        </a>
      </footer>
    </>
  );
}
