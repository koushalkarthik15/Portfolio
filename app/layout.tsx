import { PROFILE } from "@/lib/data";
import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import StarfieldBg from "@/components/3d/StarfieldBg";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/layout/CommandPalette";
import PixelPanda from "@/components/ui/PixelPanda";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.portfolioUrl),
  title: {
    default: PROFILE.name + " | " + PROFILE.role,
    template: "%s | " + PROFILE.name,
  },
  description: "Explore software projects by D Koushal Karthik Rao, from full-stack applications and machine learning to security tools and environmental dashboards.",
  authors: [{ name: PROFILE.name }],
  openGraph: { type: "website", siteName: PROFILE.name, images: ["/portfolio-preview"] },
  twitter: { card: "summary_large_image", images: ["/portfolio-preview"] },
};

const themeInitScript = `
(function() {
  document.documentElement.classList.add("dark");
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${newsreader.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="min-h-screen flex flex-col font-[family-name:var(--font-newsreader),Georgia,serif] antialiased relative"
        style={{ backgroundColor: "var(--paper)", color: "var(--ink)" }}
      >
        <ThemeProvider>
          <StarfieldBg />
          <main className="relative z-10 flex-grow">{children}</main>
          <Footer />
          <CommandPalette />
          <PixelPanda />
        </ThemeProvider>
      </body>
    </html>
  );
}
