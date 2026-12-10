import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Footer from "@/components/sections/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Skipnav from "@/components/ui/Skipnav";
import ThemeSelector from "@/components/ui/ThemeSelector";
import Nav from "@/components/ui/Nav";
import { THEMES } from "@/constants";
import MotionProvider from "@/components/providers/MotionProvider";
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vtlanglois.dev"),
  title: {
    template: "%s | Vincent Langlois - Software Engineer",
    default: "Vincent Langlois - Software Engineer",
  },
  description:
    "Portfolio website for Vincent Langlois, a senior software engineer focused on web development, UI / UX, and accessibility.",
  creator: "Vincent Langlois",
  openGraph: {
    type: "website",
    siteName: "Vincent Langlois",
    // Uses the current page's URL. Titles and descriptions come from each page
    url: "./",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              const themes = ${JSON.stringify(THEMES)};
              const requestedTheme = new URLSearchParams(window.location.search).get('theme');
              let storedTheme = null;
              try {
                storedTheme = localStorage.getItem('theme');
              } catch {}
              const theme = themes.includes(requestedTheme)
                ? requestedTheme
                : themes.includes(storedTheme)
                  ? storedTheme
                  : null;
              if (theme) {
                document.documentElement.setAttribute('data-theme', theme);
                try {
                  localStorage.setItem('theme', theme);
                } catch {}
              }
            `,
          }}
        />
      </head>
      <body className={`${roboto.variable} antialiased`}>
        {/* <header>
          Header
        </header> */}
        <Skipnav />
        <MotionProvider>
          <ThemeSelector />
          <Nav />
          <main id="main">{children}</main>
        </MotionProvider>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
