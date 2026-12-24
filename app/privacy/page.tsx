import { CalendarClock, FileX2, LockKeyhole, MonitorSmartphone, Sparkles, Users } from "lucide-react";
import { discovery } from "../discovery";
import { LegalPage, mail, type LegalSection } from "../legal-page";
import { aiModels, aiService, guestDrafts, retention, sharedTrips } from "../legal";

export function generateMetadata() {
  return discovery(process.env.GATELEAF_LANDING_ORIGIN, "/privacy").metadata;
}

const points = [
  {
    icon: Sparkles,
    title: "AI sees only what you send",
    text: `Your trip request and the documents or text you choose are sent to ${aiService} for AI processing.`,
  },
  {
    icon: FileX2,
    title: "Raw uploads aren’t stored",
    text: "Files are read, then discarded. Gateleaf keeps the details you confirm and short excerpts showing where they came from.",
  },
  {
    icon: LockKeyhole,
    title: "Saved trips are encrypted",
    text: "Trips you save to your account are encrypted in a private database.",
  },
  {
    icon: MonitorSmartphone,
    title: "Guest drafts stay in your tab",
    text: guestDrafts + " They aren’t saved to an account unless you sign in and save.",
  },
  {
    icon: CalendarClock,
    title: "Trips don’t stay forever",
    text: retention + " The app shows the exact date.",
  },
  {
    icon: Users,
    title: "Your documents stay yours",
    text: sharedTrips,
  },
];

const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        Gateleaf is made by Helion Studio (“we” or “us”). This policy covers this website and the Gateleaf app. If you
        have a question about it or about your information, email {mail}.
      </p>
    ),
  },
  {
    id: "what",
    title: "What we process",
    body: (
      <ul>
        <li>
          <strong>Your trip request.</strong> What you type when you plan: when and where you’d like to go, who’s
          coming, and your answers to Gateleaf’s questions.
        </li>
        <li>
          <strong>Documents and text you choose.</strong> Flight and hotel confirmations, notes or pasted booking text
          that you choose to review. Raw uploads aren’t stored. Gateleaf keeps the details you confirm, short excerpts
          that show where each detail came from, and the file name.
        </li>
        <li>
          <strong>Your saved trip.</strong> Your plan, flights, hotels, itinerary, checklists and the record of what
          you submitted, if you save them to an account.
        </li>
        <li>
          <strong>Your account.</strong> A Gateleaf username and password, plus recovery codes if you ask for them.
          Google sign-in is optional; if you use it, Google confirms who you are and Gateleaf doesn’t keep your Google
          access tokens.
        </li>
        <li>
          <strong>Emails you send us.</strong> Your email address and whatever you write.
        </li>
      </ul>
    ),
  },
  {
    id: "ai",
    title: "AI processing",
    body: (
      <>
        <p>
          Gateleaf uses AI to suggest trip plans and to read the booking details you choose to review. When you use
          these features, your trip request and the documents or text you select are sent to {aiService}, which
          provides {aiModels}. The app names the service before you send anything. {aiService} handles what it
          receives under its own data policies.
        </p>
        <p>
          Nothing goes to AI until you choose a feature that uses it. AI plans are provisional ideas, not bookings or
          checked facts.
        </p>
      </>
    ),
  },
  {
    id: "leave-out",
    title: "What to leave out",
    body: (
      <p>
        Keep passports, bank statements and ID numbers out of Gateleaf. Before AI review, remove names, passport
        numbers, reservation codes and financial details from what you send. Gateleaf can hide some of these for you,
        but its automatic detection is partial, so check what you send.
      </p>
    ),
  },
  {
    id: "storage",
    title: "Where it’s kept",
    body: (
      <>
        <p>
          Saved trips are encrypted and stored in a private database. {guestDrafts} They stay out of your account
          until you sign in and save, and closing the tab or clearing your browser can remove them sooner. Raw uploads
          are never stored.
        </p>
        <p>These services run Gateleaf and process information for it:</p>
        <ul>
          <li>
            <strong>{aiService}</strong> provides {aiModels}, for AI processing.
          </li>
          <li>
            <strong>Vercel</strong> hosts this website and the Gateleaf app.
          </li>
          <li>
            <strong>Supabase</strong> stores saved trips, encrypted, and runs Google sign-in.
          </li>
          <li>
            <strong>Google</strong> confirms your identity, only if you choose Google sign-in.
          </li>
        </ul>
        <p>
          Your information may be processed outside India, including in Japan, where the app’s servers and database
          run, and in the United States, for AI processing. Dodo Payments handles checkout and subscription billing using your email and billing information. We do not send your itinerary or travel documents to Dodo Payments.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <ul>
        <li>
          {retention} The app shows the exact date for each trip.
        </li>
        <li>{guestDrafts}</li>
        <li>You stay signed in for up to seven days.</li>
        <li>You can delete a trip, or your whole account, at any time in the app.</li>
        <li>If you email us, you can ask us to delete your message and email address at any time.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Sharing a trip",
    body: (
      <ul>
        <li>{sharedTrips}</li>
        <li>
          Invitation links are private: anyone with an unused link can accept it, so send it only to the person you
          mean.
        </li>
        <li>The organizer can stop sharing at any time. Invited travellers can leave and keep their own copy.</li>
        <li>Shared plan links are read-only and expire.</li>
      </ul>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <>
        <p>
          Gateleaf uses PostHog to count visits and checkout steps. A first-party cookie keeps a random browser ID
          across the website and workspace. The app also uses essential cookies for sign-in. You can{" "}
          <a href="?analytics=off">disable PostHog analytics</a> for this browser.
        </p>
        <p>
          If anonymous usage counts are switched on, the app counts visits to each step without account IDs or
          document details, and honours Do Not Track and Global Privacy Control.
        </p>
      </>
    ),
  },
  {
    id: "choices",
    title: "Your choices",
    body: (
      <ul>
        <li>
          <strong>See and download.</strong> Use My trips to download a private backup of a trip.
        </li>
        <li>
          <strong>Correct.</strong> Edit any detail in the app.
        </li>
        <li>
          <strong>Delete.</strong> Delete a trip in My trips, or your whole account from the account menu.
        </li>
        <li>
          <strong>Ask us.</strong> Email {mail} about anything in this policy.
        </li>
      </ul>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        If we change how Gateleaf handles your information, we’ll update this page and its effective date. Questions?
        Email {mail}, and please leave passports and other personal documents out of your email.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      kicker="Privacy policy"
      title="Your trip,"
      emphasis="kept private."
      intro="What Gateleaf does with your information, in plain language."
      points={points}
      sections={sections}
    />
  );
}
