"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* The contact buttons stay on screen while the page scrolls. On the web the labelled buttons
   shrink to icons over the treatment explorer's booking panel and the footer. On the Contact page the Book button, which only links to that page, is hidden. */
export function FabAutoHide() {
  const pathname = usePathname();

  useEffect(() => {
    const fab = document.querySelector<HTMLElement>(".fab");
    if (!fab) return;
    fab.toggleAttribute("data-on-contact", pathname.startsWith("/contact"));
    const phone = matchMedia("(max-width: 1059px)");
    let request = 0;

    /* the labelled buttons are wide: over the booking panel or the footer they shrink to icons */
    const compact = () => {
      const covered = !phone.matches && Array.from(document.querySelectorAll(".explorer .pass, .site-footer")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.height > 0 && r.right > innerWidth - 300 && r.bottom > innerHeight - 220 && r.top < innerHeight;
      });
      fab.toggleAttribute("data-compact", covered);
    };

    const update = () => {
      request = 0;
      compact();
    };
    const onScroll = () => { if (!request) request = requestAnimationFrame(update); };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      fab.removeAttribute("data-compact");
      cancelAnimationFrame(request);
    };
  }, [pathname]);

  return null;
}
