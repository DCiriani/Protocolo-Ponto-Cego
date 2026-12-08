import Image from "next/image";
import tokens from "./tokens.module.css";
import styles from "./Hero.module.css";

type HeroProps = {
  promoActive?: boolean;
};

export default function Hero({ promoActive = false }: HeroProps) {
  return (
    <section className={styles.hero} id="inicio">
      <div className={tokens.wrap}>
        <div className={tokens.eyebrow} data-reveal>
          Análise Ponto Cego
        </div>
        <h1 className={styles.title} data-reveal>
          Você sempre termina pedindo desculpa por{" "}
          <em>algo que te machucou?</em>
        </h1>
        <p className={styles.lead} data-reveal>
          Na Análise Ponto Cego, eu leio suas respostas e escrevo,
          pessoalmente, qual padrão se repete nos seus relacionamentos, por que
          ele acontece e por onde começar a sair dele.
        </p>
        <a href="#planos" className={`${styles.btn} ${styles.big}`} data-reveal data-funnel-event="cta_planos_click" data-funnel-location="hero">
          Quero minha leitura
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        <div className={styles.price} data-reveal>
          {promoActive ? (
            <>
              <b>R$ 117,60</b> · pagamento único · questionário de 12 minutos ·
              leitura individual em até 48h
            </>
          ) : (
            <>
              <b>R$ 147</b> · pagamento único · questionário de 12 minutos ·
              leitura individual em até 48h
            </>
          )}
        </div>
        <div className={styles.authorStrip} data-reveal>
          <Image
            src="/diego-ciriani.jpg"
            alt="Diego Ciriani, psicólogo"
            width={56}
            height={56}
            className={styles.authorPhoto}
          />
          <div>
            <strong>Por Diego Ciriani</strong>
            <span>Psicólogo · CRP 04/44668</span>
          </div>
        </div>
        <div className={styles.tags} data-reveal>
          <span>
            <Check /> 100% individual
          </span>
          <span>
            <Check /> Escrita pessoalmente por mim
          </span>
          <span>
            <Check /> 1.400 a 2.000 palavras
          </span>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
