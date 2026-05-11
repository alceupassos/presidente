import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Ticker from "./components/Ticker";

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
    <html lang="pt-BR">
      <body className="antialiased">
        <Header />
        <Ticker />
        {children}
      </body>
    </html>
  );
}