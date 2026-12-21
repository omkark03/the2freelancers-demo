import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The2Freelancers — Turn your expertise into a steady pipeline",
  description: "LinkedIn lead generation for founders and sales teams, plus paid lead funnels for real estate businesses.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
