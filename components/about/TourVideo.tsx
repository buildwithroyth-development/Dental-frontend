"use client";

import { useEffect, useRef, useState } from "react";

/** Clinic tour: plays muted only while on screen. With reduced motion it waits for a tap. */
export function TourVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current!;
    userPaused.current ||= matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (!userPaused.current) el.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(el.parentElement!);
    return () => {
      observer.disconnect();
      el.pause();
    };
  }, []);

  function toggle() {
    const el = video.current!;
    userPaused.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <div className="tour">
      <video
        className="tour-video"
        src="/video/clinic-tour.mp4"
        poster="/video/clinic-tour-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="A short walk through the clinic: reception, waiting area and a treatment room"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        ref={video}
      />
      <button className="tour-toggle" type="button" aria-label={playing ? "Pause video" : "Play video"} aria-pressed={playing} onClick={toggle}>
        <svg viewBox="0 0 14 14" aria-hidden="true">
          <path fill="currentColor" d={playing ? "M3 2h3v10H3zM8 2h3v10H8z" : "M3 1.5l9 5.5-9 5.5z"} />
        </svg>
      </button>
    </div>
  );
}
