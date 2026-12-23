import Link from "next/link";
import { clinics, emailHref, site, treatments } from "@/lib/site";
import { Brand } from "./Brand";

async function Copyright() {
  "use cache";
  return <span>© {new Date().getFullYear()} {site.name}</span>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand full />
            <p style={{ marginTop: ".7rem", color: "var(--muted)", maxWidth: "32ch", fontSize: ".88rem" }}>
              30+ years of advanced dentistry in Bengaluru.
            </p>
            <p className="foot-mail">Patients abroad: <a href={emailHref}>{site.email}</a></p>
          </div>
          <div>
            <h4>Treatments</h4>
            <ul>
              {treatments.slice(0, 5).map((t) => (
                <li key={t.id}><Link href={`/treatments/${t.id}`}>{t.name}</Link></li>
              ))}
              <li><Link href="/treatments">All treatments</Link></li>
            </ul>
          </div>
          <div>
            <h4>Clinic</h4>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/doctors">Our doctors</Link></li>
              <li><Link href="/clinics">Clinic locations</Link></li>
              <li><Link href="/gallery">Smile gallery</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/tourism">Visiting Bengaluru</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            {clinics.map((c) => (
              <address style={{ marginBottom: ".6rem" }} key={c.id}>
                <Link href={`/clinics/${c.id}`}><b>{c.name}</b></Link>
                <br />
                {c.address}
                <br />
                <a href={c.phoneHref}><b>{c.phone}</b></a>
              </address>
            ))}
          </div>
        </div>
        <div className="foot-legal"><Copyright /></div>
      </div>
    </footer>
  );
}
