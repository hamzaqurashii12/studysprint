import type { Metadata } from "next";
import { Suspense } from "react";
import { StudyLoader } from "@/components/study-loader";

export const metadata: Metadata = { title: "Study" };

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <Suspense fallback={<p className="text-black/60">Getting your cards ready…</p>}>
      <StudyLoader params={params} />
    </Suspense>
  );
}
