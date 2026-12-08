import type { Metadata } from "next";
import Link from "next/link";
import Quiz from "@/components/landing/Quiz";
import Reveal from "@/components/landing/Reveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Avaliação gratuita · Análise Ponto Cego",
  description:
    "Responda 5 perguntas em menos de 2 minutos e receba uma primeira orientação sobre o padrão que pode estar se repetindo quando você pede desculpa pelo que te machucou.",
  openGraph: {
    title: "Avaliação gratuita · Análise Ponto Cego",
    description:
      "5 perguntas, menos de 2 minutos: uma primeira orientação sobre o padrão que pode estar se repetindo nas suas relações.",
    url: "https://pontocego.psicologodiegociriani.com.br/avaliacao",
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
};

export default function AvaliacaoPage() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          Ponto Cego<span>.</span>
        </Link>
      </header>

      <div className={styles.content}>
        <Quiz pricingHref="/#planos" />
      </div>

      <Reveal />
    </main>
  );
}
