"use client";

import type { MouseEvent } from "react";

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";
const running = new WeakMap<HTMLDetailsElement, Animation>();

/* Smooth, interruptible open and close. Reduced motion keeps the native behaviour. */
function toggle(event: MouseEvent<HTMLElement>) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const details = event.currentTarget.parentElement as HTMLDetailsElement;
  const answer = details.querySelector<HTMLElement>(".ans");
  if (!answer?.animate) return;
  event.preventDefault();

  const closing = details.classList.contains("closing");
  const opening = !details.open || closing;
  const from = details.open ? answer.getBoundingClientRect().height : 0;
  running.get(details)?.cancel();

  if (opening) {
    details.classList.remove("closing");
    details.open = true;
    const to = answer.getBoundingClientRect().height;
    running.set(details, answer.animate(
      [{ height: `${from}px`, opacity: from ? 1 : 0 }, { height: `${to}px`, opacity: 1 }],
      { duration: 260, easing: EASE },
    ));
  } else {
    details.classList.add("closing");
    const animation = answer.animate(
      [{ height: `${from}px`, opacity: 1 }, { height: "0px", opacity: 0 }],
      { duration: 200, easing: EASE, fill: "forwards" },
    );
    animation.onfinish = () => {
      details.open = false;
      details.classList.remove("closing");
      animation.cancel();
    };
    running.set(details, animation);
  }
}

export function Faq({ items }: { items: [question: string, answer: string][] }) {
  return (
    <div data-reveal="fade">
      <div className="faq">
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary onClick={toggle}>{question}<span className="pm" aria-hidden="true" /></summary>
            <div className="ans"><div className="ans-in">{answer}</div></div>
          </details>
        ))}
      </div>
    </div>
  );
}
