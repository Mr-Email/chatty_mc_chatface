import type { Metadata } from "next";
import { Cinzel, Figtree } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = { title: "Chatty", description: "A small chat app with a language model" };

// Chatty is an overconfident motivational cloud, so the app is a 90s office motivation poster:
// a black frame, a sunrise over the summit, and one big word in carved capitals.
const display = Cinzel({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--font-display", display: "swap" });
const text = Figtree({ subsets: ["latin"], variable: "--font-text", display: "swap" });

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <div className="scene" aria-hidden="true">
          <div className="sun"><span className="rays" /></div>
          <svg className="peaks" viewBox="0 0 1440 400" preserveAspectRatio="none">
            <path className="far" d="M0 260 L160 170 L270 225 L420 120 L560 210 L700 150 L860 235 L1010 140 L1160 215 L1300 160 L1440 220 V400 H0Z" />
            <path className="mid" d="M0 320 L190 230 L330 290 L520 175 L640 250 L760 205 L930 300 L1100 200 L1250 280 L1440 240 V400 H0Z" />
            <path className="near" d="M0 400 V350 L240 290 L420 345 L610 300 L720 330 L900 270 L1080 340 L1260 300 L1440 345 V400Z" />
            <path className="flag" d="M520 175 V138 L548 148 L520 158" />
          </svg>
        </div>
        {children}
      </body>
    </html>
  );
}
