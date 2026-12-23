import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";

// On Vercel this is filled in with the live domain automatically.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Moundir Rammit — AI Artist & Creative Technologist",
    template: "%s — Moundir Rammit",
  },
  description:
    "Moundir Rammit is an AI Artist and Creative Technologist based in Kraków, Poland, creating cinematic films, educational shorts, and marketing ads for brands.",
  keywords: [
    "AI Artist",
    "AI Creative Director",
    "AI Commercials",
    "Educational Video",
    "UGC Content Creator",
    "Creative Technologist",
    "Moundir Rammit",
  ],
  authors: [{ name: "Moundir Rammit" }],
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Moundir Rammit — AI Artist & Creative Technologist",
    description:
      "Cinematic films, educational shorts, and marketing ads. Real filmmaking meets generative production.",
    url: siteUrl,
    siteName: "Moundir Rammit",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moundir Rammit — AI Artist & Creative Technologist",
    description:
      "Cinematic films, educational shorts, and marketing ads.",
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
