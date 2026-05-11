import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, JetBrains_Mono, IBM_Plex_Serif, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import SiteChrome from "./components/SiteChrome";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const ibmPlexMono = IBM_Plex_Mono({ weight: ["400", "600"], subsets: ["latin"], variable: "--font-ibm-plex-mono", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });
const ibmPlexSerif = IBM_Plex_Serif({ weight: ["400", "600"], subsets: ["latin"], variable: "--font-ibm-plex-serif", display: "swap" });
const sourceSerif4 = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif-4", display: "swap" });

export const metadata: Metadata = {
  title: "Portal Política 2026",
  description: "Acompanhe em tempo real as eleições presidenciais, poder institucional, mídia e redes sociais.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${ibmPlexMono.variable} ${jetbrainsMono.variable} ${ibmPlexSerif.variable} ${sourceSerif4.variable}`}
    >
      <body className={`${inter.className} antialiased`}>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}