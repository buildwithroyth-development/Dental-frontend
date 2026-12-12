"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* On phones the contact buttons slide off the edge while the page is read downwards and return on
   the way back up, at the top and at the bottom, so they never sit on top of text or form fields.
   On the Contact page the Book button, which only links to that page, is hidden. */
export function FabAutoHide() {
  const pathname = usePathname();

  useEffect(() => {
    const fab = document.querySelector<HTMLElement>(".fab");
    if (!fab) return;
    fab.toggleAttribute("data-on-contact", pathname.startsWith("/contact"));
    const phone = matchMedia("(max-width: 1059px)");
    let last = scrollY, request = 0;

    const update = () => {
      request = 0;
      const y = scrollY, delta = y - last;
      const max = document.documentElement.scrollHeight - innerHeight;
      /* a sheet from one of the buttons is open, or the page is near its ends: stay visible */
      const keep = !phone.matches || y < 120 || y > max - 160 || document.querySelector(".fab-sheet:popover-open");
      if (keep) fab.removeAttribute("data-away");
      else if (delta > 6) fab.setAttribute("data-away", "");
      else if (delta < -6) fab.removeAttribute("data-away");
      if (Math.abs(delta) > 6) last = y;
    };
    const onScroll = () => { if (!request) request = requestAnimationFrame(update); };

    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(request);
      fab.removeAttribute("data-away");
    };
  }, [pathname]);

  return null;
}
