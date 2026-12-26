import { BadgeDollarSign, FilePenLine, Lightbulb, MapPinned, Stamp } from "lucide-react";
import Link from "next/link";
import { discovery } from "../discovery";
import { LegalPage, mail, type LegalSection } from "../legal-page";
import { checklistScope } from "../legal";
import { planPrices, visaFeeContext } from "../pricing";

export function generateMetadata() {
  return discovery(process.env.GATELEAF_LANDING_ORIGIN, "/terms").metadata;
}

const points = [
  {
    icon: Lightbulb,
    title: "Ideas, not bookings",
    text: "AI plans are provisional suggestions. Check places, routes, times and prices yourself.",
  },
  {
    icon: FilePenLine,
    title: "Drafts you check",
    text: "Gateleaf prepares a draft Japan visa itinerary and checklist. You review every line.",
  },
  {
    icon: Stamp,
    title: "You submit",
    text: "Gateleaf doesn’t submit visa applications or decide eligibility. You’re responsible for what you submit.",
  },
  {
    icon: MapPinned,
    title: "VFS New Delhi only, for now",
    text: "The checklist currently covers VFS New Delhi applicants only.",
  },
  {
    icon: BadgeDollarSign,
    title: "Monthly plans in US dollars",
    text: `${planPrices}. Review the total at checkout before paying.`,
  },
];

const sections: LegalSection[] = [
  {
    id: "about",
    title: "These terms",
    body: (
      <p>
        Gateleaf is made by Helion Studio (“we” or “us”). These terms cover this website and the Gateleaf app. By using
        Gateleaf, you agree to them. If you don’t agree, please don’t use Gateleaf.
      </p>
    ),
  },
  {
    id: "does",
    title: "What Gateleaf does",
    body: (
      <>
        <ul>
          <li>Suggests a day-by-day plan for a Japan trip, using AI.</li>
          <li>Compares the flight, hotel and other dates you add, and flags gaps and mismatches.</li>
          <li>Prepares a draft Japan visa itinerary (Schedule of Stay) and a paperwork checklist.</li>
        </ul>
        <p>
          {checklistScope} If that isn’t you, check the requirements for your situation with the Japanese embassy or
          consulate that covers where you live.
        </p>
      </>
    ),
  },
  {
    id: "doesnt",
    title: "What Gateleaf doesn’t do",
    body: (
      <ul>
        <li>It doesn’t submit visa applications, or deal with VFS or the embassy for you.</li>
        <li>
          It doesn’t decide or predict whether you’re eligible or whether you’ll get a visa. Only the Japanese embassy
          or consulate decides.
        </li>
        <li>It doesn’t book flights or hotels, or confirm prices, availability or opening times.</li>
        <li>
          It doesn’t watch for rule changes. Requirements can change, so check the official sources before you apply.
        </li>
        <li>It isn’t run by, or affiliated with, the Embassy of Japan or VFS Global.</li>
      </ul>
    ),
  },
  {
    id: "you",
    title: "Your responsibilities",
    body: (
      <ul>
        <li>
          You’re responsible for what you submit. Check every date, name and booking against your own records, and
          check requirements with the official sources: the{" "}
          <a href="https://www.in.emb-japan.go.jp/itpr_en/Visa.html" className="inline-link">
            Embassy of Japan in India
          </a>{" "}
          and the{" "}
          <a href="https://www.vfsglobal.com/one-pager/japan/india/delhi/pdf/Tourism-Visa.pdf" className="inline-link">
            VFS New Delhi tourism checklist
          </a>
          .
        </li>
        <li>Only add details about other travellers if they’ve agreed.</li>
        <li>Keep passports and bank records out of Gateleaf, and remove private details before using AI review.</li>
        <li>
          Keep your password and recovery code safe. Without them, a Gateleaf account can’t be recovered. Accounts
          that use Google sign-in recover through Google.
        </li>
        <li>
          Use Gateleaf lawfully. Don’t try to reach other people’s trips, disrupt the service, or upload anything you
          don’t have the right to share.
        </li>
      </ul>
    ),
  },
  {
    id: "ai",
    title: "AI suggestions",
    body: (
      <p>
        AI can get things wrong, such as where a place is, whether a route works or when something opens. Treat its
        plan as ideas, check it before you rely on it, and keep only what suits your trip.
      </p>
    ),
  },
  {
    id: "content",
    title: "Your content",
    body: (
      <p>
        Your trips stay yours. You let us store and process them only to run Gateleaf for you, as the{" "}
        <a href="/privacy" className="inline-link">
          privacy policy
        </a>{" "}
        describes.
      </p>
    ),
  },
  {
    id: "pricing",
    title: "Pricing",
    body: (
      <ul>
        <li>
          <strong>Prices.</strong> Gateleaf has monthly plans priced in US dollars: {planPrices}, as shown in our{" "}
          <Link href="/#pricing" className="inline-link">
            pricing section
          </Link>
          . Taxes are added where the law requires.
        </li>
        <li>
          <strong>Billing.</strong> A paid subscription starts after you complete hosted checkout and renews monthly
          until cancelled. Manage or cancel your subscription from billing. Viewing a plan doesn’t create a subscription.
        </li>
        <li>
          <strong>Visa fees.</strong> {visaFeeContext} Gateleaf doesn’t collect them.
        </li>
      </ul>
    ),
  },
  {
    id: "refunds",
    title: "Refunds and cancellation",
    body: (
      <>
        <p>
          Sign in to Gateleaf, open Pricing and choose Manage billing to cancel before your next renewal date.
          Your current paid period runs until the date shown in billing.
        </p>
        <p>
          For a refund request, duplicate charge or missing paid access, email {mail} with your checkout email,
          receipt or transaction reference, and a short description. Keep card details and travel documents private.
          Requests are reviewed under the terms shown at checkout and applicable law. Approved refunds are processed
          through the payment provider.
        </p>
      </>
    ),
  },
  {
    id: "pilot",
    title: "A pilot can change",
    body: (
      <p>
        Gateleaf is a pilot. Features may change, pause or stop, and the service may sometimes be unavailable. Download
        a backup of anything important from My trips.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Responsibility for outcomes",
    body: (
      <p>
        We work to keep Gateleaf accurate and useful, but we can’t promise that its suggestions, checks or checklists
        are complete, current or right for your situation, or that you’ll get a visa. As far as the law allows, we
        aren’t responsible for losses that come from relying on Gateleaf instead of checking official sources.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        If we change these terms, we’ll update this page and its effective date. Questions? Email {mail}.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      kicker="Terms of use"
      title="What we do,"
      emphasis="and what we don’t."
      intro="The terms for using this website and the Gateleaf app, in plain language."
      points={points}
      sections={sections}
    />
  );
}
