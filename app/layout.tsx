import type { Metadata, Viewport } from "next";
import { PremiumDefs } from "@/components/shared/PremiumDefs";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { FloatingContact } from "@/components/site/FloatingContact";
/* order matters: later sheets refine earlier ones */
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/pages.css";
import "./styles/home.css";
import "./styles/motion.css";
import "./styles/story.css";
import "./styles/explorer.css";
import "./styles/treatment.css";
import "./styles/doctor.css";
import "./styles/doctor-cards.css";
import "./styles/contact.css";
import "./styles/careers.css";
import "./styles/about.css";
import "./styles/technology.css";
import "./styles/fx.css";
import "./styles/wow.css";
import "./styles/brand.css";

import "./styles/tight.css";
import "./styles/black.css";
import "./styles/cinema.css";
import "./styles/clinics.css";
import "./styles/landing.css";
import "./styles/scenes.css";
import "./styles/fab.css";
import { siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  /* "./" makes each page its own canonical address */
  alternates: siteUrl ? { canonical: "./" } : undefined,
  openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: siteUrl ? "./" : undefined },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  other: { "geo.region": "IN-KA", "geo.placename": "Bengaluru" },
  title: "Dentist in Bangalore, Ashok Nagar & Domlur | Dr. Bobby Thomas",
  description:
    "Thoughtful, personalised dental care in Bengaluru. 30+ years of advanced dentistry: implants, root canal treatment, smile design and comprehensive dental care at EGL Domlur and Magrath Road.",
};

export const viewport: Viewport = { themeColor: "#0A0A0A", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /* the script below adds a class before React loads, hence suppressHydrationWarning */
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable}`}
      /* lets Next.js jump, rather than glide, to the top when changing pages */
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* entrance animations only hide content when scripts run.
            The opening title plays once: on a first visit, and only when that visit starts on the homepage. */}
        <script dangerouslySetInnerHTML={{ __html: "var h=document.documentElement.classList;h.add('js');try{if(localStorage.getItem('visited')||location.pathname!=='/')h.add('seen');localStorage.setItem('visited','1')}catch(e){}" }} />
      </head>
      <body>
        <PremiumDefs />
        <Header />
        {children}
        <Footer />
        <FloatingContact />
        <SmoothScroll />
      </body>
    </html>
  );
}
