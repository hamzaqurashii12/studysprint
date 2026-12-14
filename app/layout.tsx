import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Newsreader } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  // Next has no fallback metrics for this newer font yet; skip the adjustment
  // instead of warning on every request.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: { default: "StudySprint", template: "%s · StudySprint" },
  description: "Flashcards with Leitner boxes: the cards you miss come back first.",
};

export const viewport: Viewport = {
  themeColor: "#f7f2e8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-[1.0625rem] leading-relaxed">
        <header className="mx-auto flex w-full max-w-3xl items-baseline justify-between gap-4 px-4 pt-6 pb-2 sm:px-6">
          <Link href="/" className="font-display text-2xl font-semibold tracking-tight">
            Study<span className="text-accent italic">Sprint</span>
          </Link>
          <span className="text-sm text-ink-soft">Leitner flashcards</span>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-6 pb-16 sm:px-6">{children}</main>
        <footer className="mx-auto w-full max-w-3xl px-4 pb-8 text-sm text-ink-soft sm:px-6">
          Got it moves a card up one box (up to 5). Missed it sends it back to box 1. Lower
          boxes come first.
        </footer>
      </body>
    </html>
  );
}
