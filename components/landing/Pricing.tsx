import tokens from "./tokens.module.css";
import styles from "./Pricing.module.css";
import { PONTO20_CODE } from "@/lib/promotions";

const included = [
  {
    title: "Um questionário guiado",
    text: "Construído a partir de casos reais da minha prática, não de perguntas genéricas de teste online.",
  },
  {
    title: "Você se reconhece nas suas cenas",
    text: "Ao ler, você vai se ver nas cenas e nas frases citadas, escritas a partir das suas próprias respostas, não em descrições genéricas de personalidade.",
  },
  {
    title: "Uma leitura individual de 1.400 a 2.000 palavras",
    text: "Escrita por mim, do zero, sobre o seu caso específico: nada de modelo pronto ou texto reaproveitado.",
  },
  {
    title: "As 6 partes da sua leitura",
    text: "Padrão, papel, gatilho, função, custo e por onde começar, nessa ordem, porque é assim que faz sentido clinicamente.",
  },
  {
    title: "Um direcionamento prático, não só um diagnóstico",
    text: "Três movimentos concretos para a próxima vez que o padrão aparecer, aplicáveis ao seu caso, não conselhos genéricos de internet.",
  },
  {
    title: "Um documento seu, para sempre",
    text: "Entrega em até 48h, por e-mail e link privado. Você guarda e relê quantas vezes precisar, não é uma sessão que termina quando o tempo acaba.",
  },
];

const leituraItems = [
  "Questionário completo, de cerca de 12 minutos",
  "Leitura escrita de 1.400 a 2.000 palavras",
  "Leitura em 6 partes, com os 3 movimentos práticos",
  "Entrega em até 48h, e-mail e link privado",
];

const devolutivaItems = [
  "Tudo o que está na Leitura Ponto Cego",
  "1 encontro individual de 60 min, por vídeo",
  "Espaço para aprofundar sua leitura e tirar suas perguntas",
  "Atendimento comigo, sem repasse a terceiros",
];

type PricingProps = {
  promoActive?: boolean;
};

export default function Pricing({ promoActive = false }: PricingProps) {
  const leituraHref = promoActive
    ? `/jornada?plano=leitura&cupom=${PONTO20_CODE}`
    : "/jornada?plano=leitura";

  return (
    <section className={styles.pricing} id="planos">
      <div className={tokens.wrap}>
        <div className={tokens.eyebrow} style={{ textAlign: "center" }} data-reveal>
          Oferta
        </div>
        <h2 className={styles.heading} data-reveal>
          O que está incluído em uma Leitura Ponto Cego
        </h2>

        {promoActive && (
          <div className={styles.promoNotice} data-reveal>
            <strong>Seu benefício foi liberado.</strong>
            <span>
              Você recebeu 20% de desconto na Leitura Ponto Cego. O valor já
              será aplicado automaticamente.
            </span>
          </div>
        )}

        <div className={styles.included} data-reveal>
          <p className={styles.includedLabel}>O que você recebe:</p>
          <ul>
            {included.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.plans}>
          <div className={styles.plan} data-reveal>
            {promoActive && <div className={styles.promoBadge}>20% aplicado</div>}
            <h3>Leitura Ponto Cego</h3>
            <div className={styles.tagline}>
              Para quem quer enxergar o próprio padrão com clareza e decidir os
              próximos passos.
            </div>
            <div className={styles.price}>
              {promoActive && <span className={styles.old}>R$147</span>}
              <span className={styles.now}>{promoActive ? "R$117,60" : "R$147"}</span>
            </div>
            <div className={styles.installment}>
              {promoActive ? "ou 12x de R$9,80" : "ou 12x de R$12,25"}
            </div>
            <div className={styles.oneoff}>pagamento único · sem assinatura</div>
            {promoActive && (
              <div className={styles.discountLine}>
                Seu desconto de 20% já está aplicado
              </div>
            )}
            <ul>
              {leituraItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href={leituraHref} className={styles.btn} data-funnel-event="plan_click" data-funnel-location="planos" data-funnel-plan="leitura">
              Quero minha leitura
            </a>
          </div>

          <div className={styles.plan} data-reveal>
            <h3>Quer conversar depois de ler?</h3>
            <div className={styles.tagline}>
              Você pode acrescentar um encontro individual de 60 minutos, por
              vídeo, para aprofundar sua leitura comigo.
            </div>
            <div className={styles.price}>
              <span className={styles.now}>R$497</span>
            </div>
            <div className={styles.installment}>ou 12x de R$41,42</div>
            <div className={styles.oneoff}>
              leitura + encontro · pagamento único · sem assinatura
            </div>
            <ul>
              {devolutivaItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href="/jornada?plano=leitura_devolutiva" className={styles.btn} data-funnel-event="plan_click" data-funnel-location="planos" data-funnel-plan="leitura_devolutiva">
              Quero leitura + encontro
            </a>
          </div>
        </div>

        <div className={styles.guarantee} data-reveal>
          <h3>Garantia de reconhecimento</h3>
          <p>
            Se, ao ler sua análise, você sentir que ela poderia servir para
            qualquer pessoa, me conte em até 7 dias. Eu releio suas respostas e
            refaço os pontos necessários. Se ainda assim você não se reconhecer
            na leitura, devolvo o valor pago. É só me escrever em{" "}
            <a href="mailto:diegocirianipsicologo@gmail.com">
              diegocirianipsicologo@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
