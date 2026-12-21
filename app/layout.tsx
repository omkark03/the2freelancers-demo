import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "@fontsource-variable/schibsted-grotesk/wght-italic.css";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
