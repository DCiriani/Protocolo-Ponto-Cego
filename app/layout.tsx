import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pontocego.psicologodiegociriani.com.br"),
  title: "Análise Ponto Cego — por que você pede desculpa pelo que te machucou?",
  description:
    "Leitura escrita pessoalmente por Diego Ciriani, psicólogo, a partir das suas respostas. Entenda qual padrão se repete nos seus relacionamentos e por onde começar a sair dele. Entrega em até 48h.",
  openGraph: {
    title: "Análise Ponto Cego — por que você pede desculpa pelo que te machucou?",
    description:
      "Leitura escrita pessoalmente por Diego Ciriani, psicólogo, a partir das suas respostas. Entrega em até 48h.",
    url: "https://pontocego.psicologodiegociriani.com.br/",
    siteName: "Análise Ponto Cego",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/diego-ciriani.jpg",
        alt: "Diego Ciriani, psicólogo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Análise Ponto Cego — por que você pede desculpa pelo que te machucou?",
    description:
      "Leitura escrita pessoalmente por Diego Ciriani, psicólogo, a partir das suas respostas. Entrega em até 48h.",
    images: ["/diego-ciriani.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}