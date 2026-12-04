import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = { title: "Chatty", description: "A small chat app with a language model" };

// A soft, slightly wonky serif for Chatty's voice, and a friendly sans for everything you read.
const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], variable: "--font-display", display: "swap" });
const text = Figtree({ subsets: ["latin"], variable: "--font-text", display: "swap" });

// Paint the sky for the time of day before the page shows, so it never flashes the wrong one.
const sky = `(function(){var h=new Date().getHours();document.documentElement.dataset.sky=h<5||h>=21?"night":h<10?"dawn":h<17?"day":"dusk"})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: sky }} />
      </head>
      <body>
        <div className="sky" aria-hidden="true">
          <span className="drift one" />
          <span className="drift two" />
          <span className="drift three" />
        </div>
        {children}
      </body>
    </html>
  );
}
