// The root layout around every page: the navbar, the footer, the accessibility menu (its saved
// settings applied before the first paint), the site's two fonts, Google Analytics and the
// site-wide metadata. The favicon is src/app/favicon.ico.
import localFont from "next/font/local";
import Script from "next/script";

import Navbar from "@/app/_layout/Navbar";
import Footer from "@/app/_layout/Footer";
import AccessMenu from "@/app/_components/accessibility/AccessMenu";

import "./globals.css";

// next/font names each @font-face after the variable it is assigned to (introRust,
// instrumentSans), and globals.css's --displayFont and --bodyFont ask for "IntroRust" and
// "InstrumentSans": font family names match without regard to case, so renaming either variable
// breaks every font on the site.
const introRust = localFont({
  src: "./_fonts/IntroRust-Base.otf",
  variable: "--font-intro-rust",
});

const instrumentSans = localFont({
  src: [
    {
      path: "./_fonts/InstrumentSans.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./_fonts/InstrumentSans.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./_fonts/InstrumentSans.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-instrument-sans",
});

const GA_MEASUREMENT_ID = "G-82H5MVWKYB";

export const metadata = {
  // The home page's title; every other page sets its own, shown as "<page> | Good Boys Dog Grooming".
  title: {
    default: "Premium Dog Grooming Chicago | Good Boys Dog Grooming",
    template: "%s | Good Boys Dog Grooming",
  },
  description:
    "Luxury dog grooming salon in Chicago servicing canines of all shapes and sizes",
};

export default function RootLayout({ children }) {
  return (
    // applyAccessSettings.js sets the saved settings' data- attributes on <html> before React
    // hydrates, so <html>'s attributes are expected to differ from the server's.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Blocking on purpose: it must run before the first paint, or a saved theme or text
            size would flash the default first. A few hundred bytes, cached by the browser. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/applyAccessSettings.js" />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </head>
      <body className={`${introRust.variable} ${instrumentSans.variable}`}>
        <Navbar />
        {/* Right after the navbar, where its icon shows, so keyboard and screen reader users reach
            it near the start of the page, not after the footer. */}
        <AccessMenu />
        {children}
        <Footer />
      </body>
    </html>
  );
}
