import Script from "next/script";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {process.env.POSTHOG_PROJECT_TOKEN && (
          <Script
            id="helion-analytics"
            src="/helion-analytics.js"
            strategy="beforeInteractive"
            data-product="gateleaf"
            data-surface="landing"
            data-project-token={process.env.POSTHOG_PROJECT_TOKEN}
          />
        )}
        {children}
      </body>
    </html>
  );
}
