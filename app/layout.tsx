import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./styles.css";

const swarmPreload = `(function(){try{if(sessionStorage.getItem("jae-portfolio-swarm-build-complete")==="true"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var d=document.documentElement;d.setAttribute("data-swarm-intro","");var s=document.createElement("style");s.id="swarm-intro-preload";s.textContent="html[data-swarm-intro] [data-reveal]{visibility:hidden;opacity:0;pointer-events:none;animation:swarm-intro-failsafe 0s 4s forwards}@keyframes swarm-intro-failsafe{to{opacity:1;visibility:visible}}";document.head.appendChild(s)}catch(e){}})();`;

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
  return <html lang="en" className={inter.variable} suppressHydrationWarning><head>
    <Script id="portfolio-swarm-gate" strategy="beforeInteractive">{swarmPreload}</Script>
  </head><body>
    {children}
  </body></html>;
}
