import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://auratechlabs.in'),
  title: {
    default: "AURATECH LABS | Next-Generation Technology & Software Development",
    template: "%s | AURATECH LABS"
  },
  description: "AURATECH LABS provides premium website development, comprehensive maintenance, custom software engineering, and cutting-edge mobile applications fortified by enterprise-grade security.",
  keywords: ["AURATECH LABS", "software development", "website development", "mobile applications", "web design", "enterprise security", "custom software engineering", "tech startup", "digital agency"],
  authors: [{ name: "AURATECH LABS" }],
  creator: "AURATECH LABS",
  publisher: "AURATECH LABS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "AURATECH LABS | Next-Generation Technology",
    description: "Premium website development, custom software engineering, and cutting-edge mobile applications.",
    url: 'https://auratechlabs.in',
    siteName: 'AURATECH LABS',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "AURATECH LABS | Next-Generation Technology",
    description: "Premium website development, custom software engineering, and cutting-edge mobile applications.",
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
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} dark`}>
      <body className="min-h-screen flex flex-col bg-space-black text-white relative">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
