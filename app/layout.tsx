import type { Metadata, Viewport } from "next";
import "@fontsource-variable/syne";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import { Motion } from "@/components/motion/Motion";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { ext, links } from "@/content/site";
import "./globals.css";
import "./sections.css";

const title = "The2Freelancers | Likes don't pay invoices. Conversations do.";
const description =
  "Ravinder and Sakshi fix your LinkedIn lead generation in 90 days, start to finish: profile, posts, design and outreach.";

export const metadata: Metadata = {
  metadataBase: new URL("https://the2freelancers-demo.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <div className="dock">
          <a href={links.call} {...ext} className="flex h-12 items-center justify-center rounded-full cta-win font-semibold text-white">Book a free call</a>
        </div>
        <Motion />
      </body>
    </html>
  );
}
