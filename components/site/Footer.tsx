import Link from "next/link";
import { areas, searched, speciality } from "@/lib/areas";
import { clinics, doctors, emailHref, site, treatments } from "@/lib/site";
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

/* the search-wording lists, shown in columns */
const groups: [title: string, links: [label: string, href: string][]][] = [
  ["Best dental treatments in Bangalore", searched],
  ["Best dentists in Bangalore", doctors.map((d) => [`Best ${speciality[d.id]} in Bangalore: ${d.name}`, `/doctors/${d.id}`])],
  ["Areas we serve", areas.map((a) => [`Best Dentist in ${a.name}`, `/dentist-near/${a.id}`])],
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

          <nav className="ft-treat" aria-label="Treatments">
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

        <nav className="ft-seo" aria-label="Popular searches, doctors and areas we serve">
          {groups.map(([title, links]) => (
            <div key={title}>
              <h4>{title}</h4>
              <ul>{links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
            </div>
          ))}
        </nav>

        <div className="ft-bar">
          <Copyright />
          <a className="ft-up" href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
