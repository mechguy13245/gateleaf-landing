import { Fragment } from "react";

// Sets each rupee sign in the system font. DM Sans and Newsreader only carry ₹
// in their latin-ext files (18 KB and 85 KB), which nothing else on the site
// needs, so a single ₹ would otherwise add a font download to every visit.
export function Inr({ children }: { children: string }) {
  const [first, ...rest] = children.split("₹");
  return (
    <>
      {first}
      {rest.map((part, index) => (
        <Fragment key={index}>
          <span className="rupee">₹</span>
          {part}
        </Fragment>
      ))}
    </>
  );
}
