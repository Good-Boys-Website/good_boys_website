// The root layout around every page: the navbar, the footer, the site's two fonts, Google
// Analytics and the site-wide metadata. The favicon is src/app/favicon.ico.
import localFont from "next/font/local";
import Script from "next/script";

import Navbar from "@/app/_layout/Navbar";
import Footer from "@/app/_layout/Footer";

import "./globals.css";

// next/font names each @font-face after the variable it is assigned to (introRust,
// instrumentSans), and the CSS modules ask for "IntroRust" and "InstrumentSans": font family
// names match without regard to case, so renaming either variable breaks every font on the site.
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
    <html lang="en">
      <head>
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
        {children}
        <Footer />
      </body>
    </html>
  );
}
