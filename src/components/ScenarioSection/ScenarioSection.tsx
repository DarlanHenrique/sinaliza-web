import styles from './ScenarioSection.module.css';

export function ScenarioSection() {
  return (
    <section id="cenario" tabIndex={-1} aria-labelledby="titulo-cenario" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>O Cenário Atual</p>
          <h2 id="titulo-cenario" className={styles.title}>
            Por que a web ainda exclui pessoas surdas?
          </h2>
          <p className={styles.subtitle}>
            Embora o Brasil possua legislação avançada, a maioria dos sites trata a acessibilidade
            como um ajuste superficial, ignorando a estrutura visual e linguística necessária para
            autonomia real.
          </p>
        </header>

        <ul className={styles.grid}>
          <li className={styles.card}>
            <div className={styles.iconBox} aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                focusable="false"
              >
                <path d="m5 8 6 6" />
                <path d="m4 14 6-6 2-3" />
                <path d="M2 5h12" />
                <path d="M7 2h1" />
                <path d="m22 22-5-10-5 10" />
                <path d="M14 18h6" />
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Barreira Linguística (L1 vs. L2)</h3>
            <p className={styles.cardText}>
              Para grande parte da comunidade surda, a Libras é a língua materna (visuoespacial),
              enquanto o português escrito é uma segunda língua. Blocos densos de texto, siglas sem
              explicação e áudios sem legenda bloqueiam a compreensão e prejudicam tradutores
              automáticos.
            </p>
            <p className={styles.statHighlight}>
              Base legal: Lei Brasileira de Inclusão (Lei nº 13.146/2015).
            </p>
          </li>

          <li className={styles.card}>
            <div className={styles.iconBox} aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                focusable="false"
              >
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-3 3" />
              </svg>
            </div>
            <h3 className={styles.cardTitle}>O Abismo entre Lei e Prática</h3>
            <p className={styles.cardText}>
              Dados do <abbr title="Instituto Brasileiro de Geografia e Estatística">IBGE</abbr>{' '}
              revelam que 94,9% das pessoas com deficiência vivem em municípios cujos portais têm
              alguma característica de acessibilidade, mas apenas 4,7% contam com conformidade
              completa em todos os critérios avaliados.
            </p>
            <p className={styles.statHighlight}>
              94,9% com acesso parcial vs. apenas 4,7% com conformidade integral.
            </p>
          </li>

          <li className={styles.card}>
            <div className={styles.iconBox} aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                focusable="false"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Acessibilidade Além do Widget</h3>
            <p className={styles.cardText}>
              Instalar apenas um tradutor flutuante não corrige uma página mal estruturada. Para o
              VLibras e os leitores de tela funcionarem bem, o código exige marcação semântica,
              legendas sincronizadas, alertas visuais claros e navegação por teclado.
            </p>
            <p className={styles.statHighlight}>
              Padrões aplicados: WCAG 2.1/2.2 AAA + eMAG 3.1 + ASES.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}