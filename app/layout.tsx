import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ChatWidget from "@/components/common/ChatWidget";
import BackButton from "@/components/common/BackButton";
import SiteChrome from "@/components/common/SiteChrome";
import { getSiteSettings } from "@/lib/settings";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Distinctive serif for display headings — gives the portfolio character.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adrian Cole — Creative Director & Visual Designer",
  description:
    "Portfolio of Adrian Cole. Bold brand identities, motion, and digital experiences for brands that refuse to blend in.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch shared site settings (header/footer) from Sanity — falls back to
  // defaults when the CMS is empty.
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      // The inline script below sets data-theme on <html> before hydration to
      // avoid a theme flash, so the client <html> attributes intentionally
      // differ from the server render. Tell React that's expected (one level
      // deep — does not affect descendants). Per Next.js docs:
      // node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Apply saved theme before paint (avoids a flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='light')document.documentElement.setAttribute('data-theme','light')}catch(e){}`,
          }}
        />
        <SiteChrome
          header={<Header header={settings.header} />}
          backButton={<BackButton />}
          footer={
            <Footer
              footer={settings.footer}
              navLinks={settings.header.navLinks}
              logoText={settings.header.logoText}
            />
          }
          chat={
            settings.chat.enabled ? (
              <ChatWidget greeting={settings.chat.greeting} />
            ) : null
          }
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
