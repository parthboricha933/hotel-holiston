import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel Holiston — Premium Accommodation in Dwarka, Gujarat",
  description:
    "Experience comfort & luxury at Hotel Holiston, Dwarka. Premium rooms, 24/7 service, pilgrim-friendly accommodation near the sacred Dwarkadhish Temple.",
  keywords: [
    "Hotel Holiston",
    "Dwarka Hotel",
    "Dwarka Gujarat",
    "Pilgrim Hotel",
    "Premium Accommodation Dwarka",
    "Rooms in Dwarka",
  ],
  authors: [{ name: "Hotel Holiston" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Hotel Holiston — Premium Accommodation in Dwarka, Gujarat",
    description:
      "Experience comfort & luxury at Hotel Holiston, Dwarka. Premium rooms, 24/7 service, pilgrim-friendly accommodation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${jost.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
