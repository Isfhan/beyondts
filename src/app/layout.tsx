import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ProgressProvider } from "@/components/progress-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "BeyondTS — You know TypeScript. Now learn Go and Rust.",
    template: "%s · BeyondTS",
  },
  description:
    "Learn Go and Rust side by side, using the TypeScript you already know. Clear comparisons, real code, and the reasons behind each language's rules.",
  keywords: ["TypeScript", "Go", "Rust", "learn Go", "learn Rust", "programming languages"],
  authors: [{ name: "BeyondTS" }],
  openGraph: {
    title: "BeyondTS — You know TypeScript. Now learn Go and Rust.",
    description:
      "Learn Go and Rust side by side, using the TypeScript you already know.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0d0c" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider>
          <ProgressProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <div className="flex-1">{children}</div>
              <SiteFooter />
            </div>
          </ProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
