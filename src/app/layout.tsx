import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Oswald, Inter } from "next/font/google";



export const metadata: Metadata = {
  title: 'APEX FORGE | Competition-Grade Equipment',
  description: 'Forge your legacy with competition-grade strength equipment engineered for the relentless.',
  keywords: ["powerlifting gear, power racks, training equipment, apex forge athletics, calibrated plates"],
  openGraph: {
    "title": "Apex Forge Athletics",
    "description": "Professional gym equipment engineered for the relentless.",
    "siteName": "Apex Forge Athletics"
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${oswald.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
