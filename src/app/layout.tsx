import type { Metadata } from "next";
import { Cardo, Geist, Kalam } from "next/font/google";
import { AppProviders } from "./AppProviders";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { SiteHeader } from "@/shared/components/SiteHeader";
import { ThemeProvider } from "@/shared/components/ThemeProvider";
import "./globals.css";

const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Classical, Bible-edition style face with a "hebrew" subset (niqqud, dagesh, mapik, maqef).
const hebrew = Cardo({
  variable: "--font-hebrew-serif",
  weight: ["400", "700"],
  subsets: ["hebrew"],
  display: "swap",
});

// Handwriting face for the short Portuguese texts of flashcards and quizzes (never for Hebrew).
// Only the "latin" subset: it covers Portuguese accents, the middle dot and curly quotes.
const hand = Kalam({
  variable: "--font-kalam",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AlefLab",
    template: "%s · AlefLab",
  },
  description: "Estude e pratique hebraico bíblico com flash cards, quizzes e leitura guiada.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${hebrew.variable} ${hand.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <AppProviders>
            <SiteHeader />
            <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">{children}</main>
            <SiteFooter />
          </AppProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
