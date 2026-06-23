import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Shark Systems | AI Automation & Website Development",
  description: "Build high-performance websites and automate core business processes. Gain real-time insights, eliminate manual tasks, and unlock scalable growth with systems designed to run 24/7.",
  keywords: "AI Automation, Web Development, Website Design, Next.js, Tech Consultancy, Business Automation, Lead Generation, Webflow",
  authors: [{ name: "Shark Systems" }],
  creator: "Shark Systems",
  publisher: "Shark Systems",
  metadataBase: new URL("https://sharksystems.com"),
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Shark Systems | AI Automation & Website Development",
    description: "Build high-performance websites and automate core business processes. Gain real-time insights, eliminate manual tasks, and unlock scalable growth with systems designed to run 24/7.",
    url: "https://sharksystems.com",
    siteName: "Shark Systems",
    images: [
      {
        url: "/sharkLogo.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shark Systems | AI Automation & Website Development",
    description: "Build high-performance websites and automate core business processes.",
    images: ["/sharkLogo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body style={{ backgroundColor: "#0b0b0b", margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
