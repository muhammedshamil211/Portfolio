import "./globals.css";

import Navbar from "@/components/Navbar/Navbar";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";
import CustomCursor from "@/components/CustomCursor/CustomCursor";

import Script from "next/script";

export const metadata = {
  metadataBase: new URL('https://shamil.dev'), // Replace with your actual domain
  title: {
    default: "Shamil Muhammed | Professional MERN Stack Developer",
    template: "%s | Shamil Muhammed"
  },
  description: "Specializing in high-performance MERN Stack applications and cinematic digital experiences. Transform your business ideas into scalable engineering solutions.",
  keywords: [
    "Shamil Muhammed", 
    "MERN Stack Developer", 
    "Full Stack Engineer", 
    "React Developer", 
    "Node.js Expert", 
    "Freelance Web Developer India", 
    "Scalable Business Solutions",
    "Cinematic Web Design"
  ],
  authors: [{ name: "Shamil Muhammed" }],
  creator: "Shamil Muhammed",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shamil.dev",
    title: "Shamil Muhammed | Scalable MERN Solutions",
    description: "Engineering high-conversion digital journeys with the MERN Stack. View my professional portfolio.",
    siteName: "Shamil Muhammed Portfolio",
    images: [
      {
        url: "/og_image.png",
        width: 1200,
        height: 630,
        alt: "Shamil Muhammed - MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shamil Muhammed | MERN Stack Developer",
    description: "Transforming business problems into engineered solutions.",
    images: ["/og_image.png"],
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Shamil Muhammed",
  "url": "https://shamil.dev",
  "jobTitle": "MERN Stack Developer",
  "description": "Professional MERN Stack Developer specializing in high-performance business applications and cinematic user interfaces.",
  "sameAs": [
    "https://github.com/shamil", // Replace with real links
    "https://linkedin.com/in/shamil"
  ],
  "knowsAbout": ["React", "Node.js", "MongoDB", "Express", "Web Engineering", "UI/UX Design"]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <CustomCursor />
          <div className="ambient-light-1" />
          <div className="ambient-light-2" />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
