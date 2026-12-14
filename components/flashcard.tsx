"use client";

import { useEffect, useRef } from "react";

type Props = { front: string; back: string; revealed: boolean };

const face =
  "flashcard-face paper-card ruled flex min-h-[18rem] flex-col gap-6 px-6 pt-5 pb-8 sm:min-h-[20rem] sm:px-10";
const label = "text-xs font-bold tracking-[0.18em] text-ink-soft uppercase";
const text = "font-display text-[1.65rem] leading-snug break-words whitespace-pre-line sm:text-3xl";

/**
 * The big study card. Both faces share one grid cell; revealing turns the card
 * over in 3D (a cross-fade with reduced motion). The hidden face is aria-hidden.
 */
export function Flashcard({ front, back, revealed }: Props) {
  const answerRef = useRef<HTMLDivElement>(null);

  // Move focus to the answer when it appears, so screen readers read it out.
  useEffect(() => {
    if (revealed) answerRef.current?.focus({ preventScroll: true });
  }, [revealed]);

  return (
    <div className="flashcard" data-flipped={revealed}>
      <div className="flashcard-inner">
        <div className={`${face} flashcard-front`} aria-hidden={revealed}>
          <p className={label}>Question</p>
          <p className={text}>{front}</p>
        </div>
        <div ref={answerRef} tabIndex={-1} className={`${face} flashcard-back`} aria-hidden={!revealed}>
          <p className={`${label} text-accent`}>Answer</p>
          <p className={text}>{back}</p>
        </div>
      </div>
    </div>
  );
}
