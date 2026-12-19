import Image from "next/image";
import { BedDouble, CalendarDays, FileDown, FileText, ScanEye } from "lucide-react";
import preview from "../public/itinerary-preview.webp";

// The image and PDF are regenerated with scripts/render-itinerary-preview.mjs.
// Keep this description generic so it stays true when the sample changes.
const alt =
  "First page of a sample Japan visa itinerary (Schedule of Stay) made with fictional bookings. A table lists the date, activity plan, contact number and hotel for each day of the trip, with draft notices at the top and bottom.";

export function ItinerarySection() {
  return (
    <section id="itinerary" className="itinerary" aria-labelledby="itinerary-title">
      <div className="wrap itinerary-inner">
        <div className="itinerary-copy">
          <span className="kicker">
            <span className="dash" /> Japan visa itinerary
          </span>
          <h2 id="itinerary-title">
            From plan
            <br />
            <em>to paper.</em>
          </h2>
          <p>
            VFS New Delhi asks for an itinerary in Japan with your hotel and contact details. Gateleaf drafts your Japan
            visa itinerary (Schedule of Stay) from your plan and bookings, in the embassy’s four columns.
          </p>
          <ul>
            <li>
              <CalendarDays aria-hidden />
              Date, activity plan, contact and hotel for every day
            </li>
            <li>
              <BedDouble aria-hidden />
              Nights without a hotel are flagged before you print
            </li>
            <li>
              <FileText aria-hidden />
              An A4 PDF, plus a Word file you can edit
            </li>
            <li>
              <ScanEye aria-hidden />
              Marked as a draft until you’ve reviewed every day
            </li>
          </ul>
          <a href="/sample-japan-visa-itinerary.pdf" className="text-link">
            <FileDown size={18} aria-hidden /> Open the sample PDF
          </a>
        </div>
        <figure className="sheet-figure">
          <div className="sheet">
            <span className="sheet-tag">Sample · fictional trip</span>
            <Image alt={alt} src={preview} unoptimized />
          </div>
          <figcaption>A real Gateleaf export of a fictional trip.</figcaption>
        </figure>
      </div>
    </section>
  );
}
