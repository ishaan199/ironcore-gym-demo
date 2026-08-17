import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "IronCore Fitness | Premium Gym & Strength Facility",
  description:
    "Transform your physique and mindset with Olympic-standard equipment, periodized strength training, and certified elite coaching.",
  keywords: [
    "gym",
    "fitness center",
    "personal training",
    "strength and conditioning",
    "HIIT workouts",
    "functional training",
    "weight loss",
  ],
  authors: [{ name: "IronCore Fitness" }],
  creator: "IronCore Fitness",
  metadataBase: new URL("https://ironcore-gym-demo.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ironcore-gym-demo.vercel.app",
    title: "IronCore Fitness | Built For Those Who Train",
    description:
      "Push your limits with structured strength training, 1-on-1 coaching, and 24/7 premium facility access.",
    siteName: "IronCore Fitness",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "IronCore Gym Facility & Weights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IronCore Fitness | Premium Strength & Conditioning",
    description:
      "Olympic-standard equipment, master coaches, and structured training programs.",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: "IronCore Fitness",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    description:
      "Premium strength training facility and athletic conditioning studio.",
    priceRange: "₹₹",
    openingHours: ["Mo-Sa 05:00-23:00", "Su 06:00-20:00"],
    telephone: "+91-98765-43210",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot 42, Sector 18, Commercial Hub",
      addressLocality: "Main Metro City",
      addressRegion: "State",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "28.6139",
      longitude: "77.2090",
    },
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${oswald.variable}`}>{children}</body>
    </html>
  );
}
