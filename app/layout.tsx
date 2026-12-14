import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "StudySprint", template: "%s · StudySprint" },
  description: "Flashcards with Leitner boxes: the cards you miss come back first.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <header className="mx-auto w-full max-w-3xl px-4 py-5">
          <Link href="/" className="text-xl font-semibold">
            StudySprint
          </Link>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16">{children}</main>
      </body>
    </html>
  );
}
