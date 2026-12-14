import { MAX_BOX, type Box } from "@/lib/leitner";

/** "Box 3" plus five little slots, filled up to the card's box. */
export function BoxPips({ box }: { box: Box }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-ink-soft">
      Box {box}
      <span aria-hidden="true" className="flex gap-[3px]">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`h-2.5 w-1.5 rounded-[2px] ${i < box ? "bg-accent" : "bg-line"}`}
          />
        ))}
      </span>
    </span>
  );
}
