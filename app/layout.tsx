import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
/* order matters: later sheets refine earlier ones */
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/pages.css";
import "./styles/home.css";
import "./styles/motion.css";
import "./styles/story.css";
import "./styles/treatments.css";
import "./styles/treatment.css";
import "./styles/doctor.css";
import "./styles/contact.css";
import "./styles/careers.css";
import "./styles/about.css";
import "./styles/technology.css";
import "./styles/fx.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Dr. Bobby Thomas Dental & Implant Centre | Dentist in Bengaluru",
  description:
    "Thoughtful, personalised dental care in Bengaluru. 30+ years of advanced dentistry: implants, root canal treatment, smile design and comprehensive dental care at EGL Domlur and Magrath Road.",
};

export const viewport: Viewport = { themeColor: "#FFFDFB", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /* the script below adds a class before React loads, hence suppressHydrationWarning */
    <html
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable}`}
      /* lets Next.js jump, rather than glide, to the top when changing pages */
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* entrance animations only hide content when scripts run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
