"use client";

import { useEffect, useRef } from "react";

type Props = { front: string; back: string; revealed: boolean };

const faceClass =
  "flashcard-face paper-card ruled flex min-h-[18rem] flex-col gap-6 px-6 pt-5 pb-8 sm:min-h-[20rem] sm:px-10";
const labelClass = "text-xs font-bold tracking-[0.18em] text-ink-soft uppercase";
const textClass = "font-display text-[1.65rem] leading-snug break-words whitespace-pre-line sm:text-3xl";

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
        <div className={`${faceClass} flashcard-front`} aria-hidden={revealed}>
          <p className={labelClass}>Question</p>
          <p className={textClass}>{front}</p>
        </div>
        <div ref={answerRef} tabIndex={-1} className={`${faceClass} flashcard-back`} aria-hidden={!revealed}>
          <p className={`${labelClass} text-accent`}>Answer</p>
          <p className={textClass}>{back}</p>
        </div>
      </div>
    </div>
  );
}
