"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { getImageProps, type StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clinics, treatments } from "@/lib/site";
import { images } from "@/lib/images";
import { Photo } from "@/components/shared/Photo";
import { Brand } from "./Brand";
import { QuickBar } from "./QuickBar";

const Chevron = () => (
  <svg className="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

/** A menu thumbnail is 44px wide, so ask the image optimiser for a small copy instead of the full photograph. */
const thumbUrl = (img: StaticImageData) => getImageProps({ src: img, alt: "", width: 56, height: 56 }).props.src;

const Thumb = ({ id }: { id: string }) => (
  <span className="th" aria-hidden="true" style={{ backgroundImage: `url(${thumbUrl(images[`treat-${id}`])})` }} />
);

const techNav = [
  { id: "oral-scanner", name: "Oral Scanner", note: "Digital 3D scans, no impressions", image: "tech/oral-scanner" },
  { id: "scano-air", name: "Scano Air", note: "AI-assisted oral health screening", image: "tech/scano-air" },
  { id: "dental-laser", name: "Laser Dentistry", note: "Precise soft-tissue treatment", image: "tech/laser" },
  { id: "ai-xray", name: "AI-Assisted X-ray", note: "Quick handheld digital X-rays", image: "tech/ai-xray" },
  { id: "cbct-opg", name: "CBCT & OPG Imaging", note: "3D and panoramic X-ray imaging", image: "tech/cbct-opg" },
  { id: "dental-microscope", name: "Dental Microscope", note: "Magnified, precise treatment", image: "tech/dental-microscope" },
  { id: "class-b-autoclave", name: "Class B Autoclave", note: "Advanced instrument sterilisation", image: "tech/class-b-autoclave" },
];

/* the bottom bar on phones: one icon each, filled when you are on that page */
const tabs = [
  { href: "/", label: "Home", d: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" },
  { href: "/treatments", label: "Treatments", d: "M7.5 3C4.9 3 3.5 5 3.5 7.6c0 2 .9 3.3 1.5 5 .7 2.2.7 8.4 2.8 8.4 1.9 0 1.6-5.6 4.2-5.6s2.3 5.6 4.2 5.6c2.1 0 2.1-6.2 2.8-8.4.6-1.700 1.500-3 1.500-5C20.500 5 19.100 3 16.500 3c-1.8 0-2.7 1-4.5 1s-2.700-1-4.500-1z" },
  { href: "/doctors", label: "Doctors", d: "M12 3a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zM4 21c0-4 3.600-6.500 8-6.500s8 2.500 8 6.500z" },
  { href: "/clinics", label: "Clinics", d: "M12 2.500a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7zm0 4.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z" },
];

const isFinePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Floating header, treatments menu, mobile drawer, scroll progress and mobile booking bar. */
export function Header() {
  const pathname = usePathname();
  const current = (...paths: string[]) =>
    paths.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p))) ? ("page" as const) : undefined;

  const [scrolled, setScrolled] = useState(false);
  const [showCta, setShowCta] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const techRef = useRef<HTMLDivElement>(null);
  const techTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [callOpen, setCallOpen] = useState(false);
  const callRef = useRef<HTMLDivElement>(null);

  /* scroll-linked chrome, one frame per scroll */
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let request = 0;
    const update = () => {
      request = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      setScrolled(y > 24);
      setShowCta(y > innerHeight * 0.7 && y < max - 500);
      if (!reduce && progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    const onScroll = () => {
      if (!request) request = requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(request);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    /* everything behind the open menu is taken out of reach of the keyboard and screen readers */
    const behind = Array.from(document.body.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && !el.inert && !el.matches(".drawer, .drawer-scrim"),
    );
    behind.forEach((el) => (el.inert = true));
    closeButtonRef.current?.focus();
    return () => {
      document.body.classList.remove("menu-open");
      behind.forEach((el) => (el.inert = false));
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (treatmentsOpen) {
        setTreatmentsOpen(false);
        dropdownRef.current?.querySelector("button")?.focus();
      }
      if (techOpen) {
        setTechOpen(false);
        techRef.current?.querySelector("button")?.focus();
      }
      if (callOpen) {
        setCallOpen(false);
        callRef.current?.querySelector("button")?.focus();
      }
      if (menuOpen) closeMenu();
    };
    const onClick = (e: globalThis.MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setTreatmentsOpen(false);
      if (!techRef.current?.contains(e.target as Node)) setTechOpen(false);
      if (!callRef.current?.contains(e.target as Node)) setCallOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  });

  function closeMenu() {
    setMenuOpen(false);
    /* once the page behind is usable again */
    requestAnimationFrame(() => (openerRef.current ?? menuButtonRef.current)?.focus({ preventScroll: true }));
  }

  /* sliding hover highlight: the first hover appears in place, later hovers slide between links */
  function highlight(e: MouseEvent<HTMLElement>) {
    const indicator = indicatorRef.current, nav = navRef.current;
    if (!indicator || !nav || !isFinePointer()) return;
    const r = e.currentTarget.getBoundingClientRect(), n = nav.getBoundingClientRect();
    const first = !indicator.classList.contains("on");
    if (first) indicator.classList.add("instant");
    indicator.style.width = `${r.width}px`;
    indicator.style.transform = `translateX(${r.left - n.left}px)`;
    if (first) {
      void indicator.offsetWidth;
      indicator.classList.remove("instant");
    }
    indicator.classList.add("on");
  }

  /* a click on any link inside the menus closes them */
  const closeOnLink = (e: MouseEvent) => {
    if (!(e.target as Element).closest("a")) return;
    setTreatmentsOpen(false);
    setTechOpen(false);
    setMenuOpen(false);
  };

  /* a page left behind can stay in the document, hidden, so go to the <main> that is on screen */
  function skipToContent(e: MouseEvent) {
    const main = Array.from(document.querySelectorAll("main")).find((el) => el.getClientRects().length);
    if (!main) return;
    e.preventDefault();
    main.tabIndex = -1;
    main.focus();
  }

  return (
    <>
      <a className="skip" href="#main" onClick={skipToContent}>Skip to content</a>

      <header className={scrolled ? "site-header scrolled" : "site-header"}>
        <div className="wrap">
          <div className="bar">
            <Brand />
            <nav className="nav" aria-label="Main" ref={navRef} onMouseLeave={() => indicatorRef.current?.classList.remove("on")}>
              <span className="nav-ind" aria-hidden="true" ref={indicatorRef} />
              <Link href="/" aria-current={current("/")} onMouseEnter={highlight}>Home</Link>
              <div
                className="dd"
                data-open={treatmentsOpen ? "" : undefined}
                ref={dropdownRef}
                onClick={closeOnLink}
                onMouseEnter={() => {
                  if (!isFinePointer()) return;
                  clearTimeout(closeTimer.current);
                  setTreatmentsOpen(true);
                }}
                onMouseLeave={() => {
                  if (isFinePointer()) closeTimer.current = setTimeout(() => setTreatmentsOpen(false), 140);
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setTreatmentsOpen(false);
                }}
              >
                <button
                  type="button"
                  aria-expanded={treatmentsOpen}
                  aria-controls="dd-treat"
                  aria-current={current("/treatments")}
                  onClick={() => setTreatmentsOpen((open) => !open)}
                  onMouseEnter={highlight}
                >
                  Treatments <Chevron />
                </button>
                <div className="dd-panel" id="dd-treat">
                  <div className="dd-head">
                    <Link href="/treatments">All treatments</Link>
                    <small>{treatments.length} areas of care</small>
                  </div>
                  <div className="dd-list">
                    {treatments.map((t) => (
                      <Link href={`/treatments/${t.id}`} key={t.id}>
                        <Thumb id={t.id} />
                        <span className="tx"><b>{t.name}</b><small>{t.short}</small></span>
                      </Link>
                    ))}
                  </div>
                  <Link className="dd-feature" href="/contact">
                    <Photo name="about-2" alt="" sizes="260px" />
                    <b>Not sure what you need?</b>
                    <small>Book a consultation and we will explain your options.</small>
                    <span className="go">Book a consultation <Arrow /></span>
                  </Link>
                </div>
              </div>
              <div
                className="dd dd-sm"
                data-open={techOpen ? "" : undefined}
                ref={techRef}
                onClick={closeOnLink}
                onMouseEnter={() => {
                  if (!isFinePointer()) return;
                  clearTimeout(techTimer.current);
                  setTechOpen(true);
                }}
                onMouseLeave={() => {
                  if (isFinePointer()) techTimer.current = setTimeout(() => setTechOpen(false), 140);
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setTechOpen(false);
                }}
              >
                <button
                  type="button"
                  aria-expanded={techOpen}
                  aria-controls="dd-tech"
                  aria-current={current("/technology")}
                  onClick={() => setTechOpen((open) => !open)}
                  onMouseEnter={highlight}
                >
                  Technology <Chevron />
                </button>
                <div className="dd-panel" id="dd-tech">
                  <div className="dd-head">
                    <Link href="/technology">All technology</Link>
                    <small>{techNav.length} technologies</small>
                  </div>
                  <div className="dd-list">
                    {techNav.map((t) => (
                      <Link href={`/technology/${t.id}`} key={t.id}>
                        <span className="th" aria-hidden="true" style={{ backgroundImage: `url(${thumbUrl(images[t.image])})` }} />
                        <span className="tx"><b>{t.name}</b><small>{t.note}</small></span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <Link href="/about" aria-current={current("/about")} onMouseEnter={highlight}>About Us</Link>
              <Link href="/doctors" aria-current={current("/doctors")} onMouseEnter={highlight}>Meet the Doctors</Link>
              <Link href="/careers" aria-current={current("/careers")} onMouseEnter={highlight}>Careers</Link>
              <Link href="/contact" aria-current={current("/contact", "/clinics")} onMouseEnter={highlight}>Contact</Link>
            </nav>
            <div className="header-actions">
              <div
                className="calls"
                data-open={callOpen ? "" : undefined}
                ref={callRef}
                onClick={(e) => { if ((e.target as Element).closest("a")) setCallOpen(false); }}
                onMouseEnter={() => { if (isFinePointer()) setCallOpen(true); }}
                onMouseLeave={() => { if (isFinePointer()) setCallOpen(false); }}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setCallOpen(false); }}
              >
                <button
                  className="icon-btn"
                  type="button"
                  aria-label="Call a clinic"
                  aria-expanded={callOpen}
                  aria-controls="call-panel"
                  /* a mouse has already opened it by hovering, so a click must not close it again */
                  onClick={() => setCallOpen((open) => isFinePointer() || !open)}
                >
                  <PhoneIcon />
                </button>
                <div className="call-panel" id="call-panel">
                  {clinics.map((c) => (
                    <a href={c.phoneHref} key={c.id}><small>{c.name}</small><b>{c.phone}</b></a>
                  ))}
                </div>
              </div>
              <Link className="btn btn-sm book" href="/contact"><span>Book<span className="long"> appointment</span></span></Link>
              <button
                className="menu-btn"
                type="button"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="drawer"
                onClick={() => { openerRef.current = null; setMenuOpen(true); }}
                ref={menuButtonRef}
              >
                <i />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={pathname === "/" ? "progress home" : "progress"} aria-hidden="true" ref={progressRef} />

      <div className="drawer-scrim" onClick={closeMenu} />
      <div className="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu" onClick={closeOnLink}>
        <div className="drawer-top">
          <Brand />
          <button className="menu-btn" type="button" aria-label="Close menu" onClick={closeMenu} ref={closeButtonRef}>✕</button>
        </div>
        <nav aria-label="Mobile">
          <Link href="/">Home</Link>
          <details>
            <summary>Treatments <Chevron /></summary>
            <div className="m-treat">
              {treatments.map((t) => (
                <Link href={`/treatments/${t.id}`} key={t.id}><Thumb id={t.id} /><span>{t.name}</span></Link>
              ))}
            </div>
          </details>
          <details>
            <summary>Technology <Chevron /></summary>
            <div className="m-treat">
              <Link href="/technology"><span>All technology</span></Link>
              {techNav.map((t) => (
                <Link href={`/technology/${t.id}`} key={t.id}>
                  <span className="th" aria-hidden="true" style={{ backgroundImage: `url(${thumbUrl(images[t.image])})` }} />
                  <span>{t.name}</span>
                </Link>
              ))}
            </div>
          </details>
          <Link href="/about">About Us</Link>
          <Link href="/doctors">Meet the Doctors</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="m-more">
          <Link href="/treatments">All treatments</Link>
          <Link href="/clinics">Clinics</Link>
          <Link href="/gallery">Smile gallery</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/tourism">Visiting Bengaluru</Link>
          <Link href="/careers">Careers</Link>
        </div>
        <div className="drawer-cta">
          <Link className="btn" href="/contact">Book a consultation <Arrow /></Link>
          {clinics.map((c) => (
            <a className="btn btn-ghost" href={c.phoneHref} key={c.id}><PhoneIcon /> {c.name.split(",")[0]}: {c.phone}</a>
          ))}
        </div>
      </div>

      {pathname !== "/contact" && <QuickBar show={showCta} />}

      <nav className="tabbar" aria-label="Sections">
        {tabs.map((t) => (
          <Link href={t.href} key={t.href} aria-current={current(t.href)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.d} fillRule="evenodd" /></svg>
            <span>{t.label}</span>
          </Link>
        ))}
        <button type="button" aria-expanded={menuOpen} aria-controls="drawer" onClick={(e) => { openerRef.current = e.currentTarget; setMenuOpen(true); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.500h16M4 12h16M4 17.500h16" /></svg>
          <span>Menu</span>
        </button>
      </nav>
    </>
  );
}
