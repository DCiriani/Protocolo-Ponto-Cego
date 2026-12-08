import type { Metadata } from "next";
import Link from "next/link";
import Quiz from "@/components/landing/Quiz";
import Reveal from "@/components/landing/Reveal";
import FunnelTracker from "@/components/landing/FunnelTracker";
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

type AvaliacaoPageProps = {
  searchParams: Promise<{
    origem?: string | string[];
    utm_source?: string | string[];
  }>;
};

export default async function AvaliacaoPage({
  searchParams,
}: AvaliacaoPageProps) {
  const params = await searchParams;
  const origemValue = Array.isArray(params.origem)
    ? params.origem[0]
    : params.origem;
  const utmSourceValue = Array.isArray(params.utm_source)
    ? params.utm_source[0]
    : params.utm_source;
  const source = origemValue || utmSourceValue || "direto";
  const pricingHref =
    source === "direto"
      ? "/#planos"
      : `/?origem=${encodeURIComponent(source)}#planos`;

  return (
    <main className={styles.main}>
      <FunnelTracker event="avaliacao_view" />
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          Ponto Cego<span>.</span>
        </Link>
      </header>

      <div className={styles.content}>
        <Quiz pricingHref={pricingHref} source={source} />
      </div>

      <Reveal />
    </main>
  );
}
