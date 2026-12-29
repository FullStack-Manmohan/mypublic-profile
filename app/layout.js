import "./globals.css";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import LayoutWrapper from "./LayoutWrapper";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.manmohanyadav.com"),
  title:
    "Manmohan Yadav | Engineering Manager, Technical Lead & Technical Project Manager",
  description:
    "Engineering Manager, Technical Lead, and Technical Project Manager at University of Hawai'i / RCUH (NOAA Fisheries PIFSC & UHERO). Managing engineers on federal database systems with Pearl Harbor base security clearance, owner of 5 HIPAA platforms, and formerly led 40+ engineers (2M+ users). US Citizen — US Remote & Mainland Relocation.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon.png",
  },
  openGraph: {
    title:
      "Manmohan Yadav — Engineering Manager, Technical Lead & Technical Project Manager",
    description:
      "Technical Lead at UH / RCUH (NOAA Fisheries PIFSC & UHERO), 5 HIPAA production platforms, and formerly led 40+ engineers (2M+ users). US Citizen · Base Security Clearance · US Remote & Mainland Relocation.",
    url: "https://www.manmohanyadav.com",
    siteName: "Manmohan Yadav",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--fg-primary)] antialiased">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
