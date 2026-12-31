import Link from "next/link";
import { areas, searched } from "@/lib/areas";
import { clinics, emailHref, site, treatments } from "@/lib/site";
import { Brand } from "./Brand";

async function Copyright() {
  "use cache";
  return <span>© {new Date().getFullYear()} {site.name}</span>;
}

const explore: [string, string][] = [
  ["About us", "/about"],
  ["Our doctors", "/doctors"],
  ["Technology", "/technology"],
  ["Smile gallery", "/gallery"],
  ["Blog", "/blog"],
  ["Visiting Bengaluru", "/tourism"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
];

export function Footer() {
  return (
    <footer className="site-footer ft">
      <div className="wrap">
        <div className="ft-grid">
          <div className="ft-brand">
            <Brand full />
            <p>30+ years of advanced dentistry in Bengaluru.</p>
            <p className="ft-hours">Mon – Sat · 10:00 AM – 7:30 PM</p>
            <p className="ft-mail">Patients abroad: <a href={emailHref}>{site.email}</a></p>
          </div>

          <nav aria-label="Treatments">
            <h4>Treatments</h4>
            <ul className="ft-two">
              {treatments.slice(0, 5).map((t) => (
                <li key={t.id}><Link href={`/treatments/${t.id}`}>{t.name}</Link></li>
              ))}
              <li><Link className="ft-all" href="/treatments">All treatments →</Link></li>
            </ul>
          </nav>

          <nav aria-label="Explore">
            <h4>Explore</h4>
            <ul className="ft-two">
              {explore.map(([label, href]) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h4>Our clinics</h4>
            <ul className="ft-clinics">
              {clinics.map((c) => (
                <li key={c.id}>
                  <Link href={`/clinics/${c.id}`}><b>{c.name}</b></Link>
                  <span>
                    <a href={c.phoneHref}>{c.phone}</a>
                    <i aria-hidden="true">·</i>
                    <a href={c.map} target="_blank" rel="noopener noreferrer">Directions</a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav className="ft-seo" aria-label="Popular treatments and areas we serve">
          <p>
            {searched.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </p>
          <p>
            <span>Patients visit us from:</span>
            {areas.map((a) => <Link href={`/dentist-near/${a.id}`} key={a.id}>{a.name}</Link>)}
          </p>
        </nav>

        <div className="ft-bar">
          <Copyright />
          <a className="ft-up" href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
