import tokens from "./tokens.module.css";
import styles from "./ForWhom.module.css";

const yes: React.ReactNode[] = [
  <>cede para acabar a briga, mesmo quando foi você quem <b>se machucou</b></>,
  <>guarda a mágoa para <b>não piorar o clima</b></>,
  <>termina pedindo desculpa por <b>algo que te machucou</b></>,
  <>sente que, se falar o que sente, a outra pessoa <b>vira o jogo</b></>,
  <>percebe esse padrão se repetindo, <b>mesmo quando a pessoa muda</b></>,
  <>percebe esse mesmo papel voltando, <b>mesmo fora de um relacionamento</b></>,
];

const no: React.ReactNode[] = [
  <>quer provar que <b>a culpa é sempre da outra pessoa</b></>,
  <>está em uma <b>crise aguda agora</b> e precisa de atendimento, não de um texto em 48h</>,
  <>espera algo bonito de ler, <b>sem se confrontar com a própria parte</b></>,
];

export default function ForWhom() {
  return (
    <section className={styles.section}>
      <div className={tokens.wrap}>
        <div className={tokens.eyebrow} data-reveal>
          Para quem é
        </div>
        <h2 className={styles.title} data-reveal>
          Esta leitura foi pensada para quem vive este ciclo.
        </h2>
        <div className={styles.grid}>
          <div className={`${styles.whom} ${styles.yes}`} data-reveal>
            <h3>Faz sentido para você se:</h3>
            <ul>
              {yes.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={`${styles.whom} ${styles.no}`} data-reveal>
            <h3>Não é para você se:</h3>
            <ul>
              {no.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
