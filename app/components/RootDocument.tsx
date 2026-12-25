import type { ReactNode } from "react";
import { Libre_Franklin } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import Footer from "./Footer";
import Navbar from "./Navbar";
import "../globals.css";

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-libre-franklin",
});

/** Structure commune aux deux layouts racine : app/(fr)/layout.tsx et app/en/layout.tsx. */
export default function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={locale}
      className={libreFranklin.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="antialiased dark:bg-bgColorDark bg-bgColorLight relative font-title">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar locale={locale} labels={getDictionary(locale).nav} />
          {children}
          <Footer locale={locale} />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
