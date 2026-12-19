"use client";

import { useState } from "react";
import { CircleCheck, CircleAlert, Building2, FilePenLine, Plane, ShieldCheck } from "lucide-react";
import { arrivals, checkTrip, type Arrival } from "./checks";

const icons = [Building2, ShieldCheck, FilePenLine];

export function SampleTrip() {
  const [day, setDay] = useState<Arrival>(12);
  const rows = checkTrip(day);
  const count = rows.filter((row) => row.review).length;

  return (
    <div id="sample" className="ticket">
      <div className="route">
        <div className="ticket-meta">
          <span>Sample trip</span>
          <span>Jan 2027</span>
        </div>
        <div className="airports">
          <div>
            <strong>DEL</strong>New Delhi
          </div>
          <div className="plane">
            <Plane size={24} fill="currentColor" strokeWidth={1.1} aria-hidden />
          </div>
          <div>
            <strong>HND</strong>Tokyo
          </div>
        </div>
        <fieldset>
          <legend>Change your arrival date</legend>
          <div className="dates">
            {arrivals.map((date) => (
              <button key={date} aria-pressed={day === date} onClick={() => setDay(date)}>
                Jan {date}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="review" aria-live="polite" aria-atomic="true">
        <div className="review-head">
          <span>Document check</span>
          <span className={count ? "warning" : ""}>
            {count ? count + " to review" : "All dates match"}
          </span>
        </div>
        <ul>
          {rows.map(({ name, review, detail }, index) => {
            const Icon = icons[index];
            const Status = review ? CircleAlert : CircleCheck;
            return (
              <li key={name}>
                <Icon size={21} aria-hidden />
                <div>
                  <strong>{name}</strong>
                  <span>{detail}</span>
                </div>
                <Status
                  size={19}
                  className={review ? "warning" : "success"}
                  aria-label={review ? "Review" : "Matches"}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
