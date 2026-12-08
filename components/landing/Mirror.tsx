import tokens from "./tokens.module.css";
import styles from "./Mirror.module.css";

const cena = [
  "Você tenta explicar o que te machucou.",
  "A conversa vira, e você começa a se defender.",
  "Para acabar o clima ruim, você cede.",
  "Depois, pede desculpa por algo que te machucou.",
  "A briga termina, mas o assunto continua sem solução.",
];

export default function Mirror() {
  return (
    <section className={styles.mirror}>
      <div className={tokens.wrap}>
        <h2 className={styles.title} data-reveal>
          Você reconhece esta cena?
        </h2>
        <div className={styles.cols}>
          <div className={styles.card} data-reveal>
            <ul>
              {cena.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className={styles.turn} data-reveal>
          Se isso se repete, o problema não é só a briga. É o{" "}
          <b>papel que você ocupa nela</b>. É esse padrão que a Análise Ponto
          Cego mostra, a partir das suas respostas.
        </p>
        <p className={styles.note} data-reveal>
          Também faz sentido se você está solteiro e percebe esse padrão se
          repetindo nas suas relações.
        </p>
      </div>
    </section>
  );
}
