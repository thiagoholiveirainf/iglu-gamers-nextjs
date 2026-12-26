import { Geist, Geist_Mono } from "next/font/google";
import "../components/layout/reset.css";
import gerarMetadata from "../components/seo";
import Apollo from "../components/apollo";
import SessaoProvider from "../components/sessao";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = gerarMetadata();

export const viewport = {
  themeColor: "#00071d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Apollo>
          <SessaoProvider>{children}</SessaoProvider>
        </Apollo>
      </body>
    </html>
  );
}
