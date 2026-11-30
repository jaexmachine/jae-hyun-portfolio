import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jae Hyun Tukushima — AI / Data Analyst",
  description: "An interactive portfolio with focused project case studies, a responsive motion system, and a custom gravity field.",
  icons: {
    icon: [
      { url: "/rocket-j-light-icon.png", type: "image/png", sizes: "128x128", media: "(prefers-color-scheme: light)" },
      { url: "/rocket-j-dark-icon.png", type: "image/png", sizes: "128x128", media: "(prefers-color-scheme: dark)" },
    ],
  },
  openGraph: {
    title: "Jae Hyun Tukushima — AI / Data Analyst",
    description: "A responsive portfolio experience with standalone project pages and custom motion design.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={inter.variable}><body>
    {children}
  </body></html>;
}
