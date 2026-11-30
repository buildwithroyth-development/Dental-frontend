"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/** Returns to the previous page of this site. A visitor who arrived from elsewhere goes to `href`. */
export function BackLink({ href }: { href: string }) {
  const router = useRouter();

  function goBack(e: MouseEvent) {
    /* leave new-tab and new-window clicks to the browser */
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    /* only counts history entries from this site; undefined in older browsers */
    const { navigation } = window as Window & { navigation?: { canGoBack: boolean } };
    if (!navigation?.canGoBack) return;
    e.preventDefault();
    router.back();
  }

  return (
    <Link className="btn btn-ghost btn-sm back" href={href} onClick={goBack}>
      <span className="arrow" aria-hidden="true">←</span> Back
    </Link>
  );
}
