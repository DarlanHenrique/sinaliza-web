import styles from './ScenarioSection.module.css';
import { RevealBlock } from '../Motion/MotionPrimitives';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export function ScenarioSection() {
  const { ref: chartRef, isVisible: isChartVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.2,
  });

  return (
    <section
      id="cenario"
      tabIndex={-1}
      aria-labelledby="titulo-cenario"
      className={`${styles.section} surface-architectural-grid`}
    >
      <div className={styles.container}>
        <div className={styles.splitLayout}>
          {/* Coluna Esquerda (5 colunas): Narrativa Editorial Sticky */}
          <RevealBlock className={styles.leadColumn}>
            <header className={styles.header}>
              <p className={styles.eyebrow}>01 • O CENÁRIO ATUAL</p>
              <h2 id="titulo-cenario" className={styles.title}>
                Por que a web ainda exclui pessoas surdas?
              </h2>
              <p className={styles.subtitle}>
                Embora o Brasil possua legislação avançada, a maioria dos sites trata a
                acessibilidade como um ajuste superficial, ignorando a estrutura visual e
                linguística necessária para autonomia real.
              </p>
            </header>

            <div className={styles.normativeBox}>
              <span className={styles.normativeLabel}>MARCO LEGAL E TÉCNICO</span>
              <p className={styles.normativeText}>
                A Lei Brasileira de Inclusão (Lei nº 13.146/2015) assegura o direito à comunicação
                em Libras, enquanto o eMAG 3.1 e a WCAG 2.2 AAA definem os requisitos estruturais
                para que interfaces digitais cumpram esse papel.
              </p>
            </div>
          </RevealBlock>

          {/* Coluna Direita (7 colunas): Bento Assimétrico com Dados IBGE */}
          <div className={styles.bentoColumn}>
            {/* Card Principal: Abismo entre Lei e Prática (Gráfico Proporcional IBGE) */}
            <RevealBlock className={`${styles.featuredCard} sinaliza-card`} delayMs={60}>
              <div className={styles.cardHeaderRow}>
                <div className={styles.iconBoxSignal} aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    focusable="false"
                  >
                    <path d="M3 3v18h18" />
                    <path d="m19 9-5 5-4-4-3 3" />
                  </svg>
                </div>
                <span className={styles.monoBadge}>DADOS NACIONAIS • IBGE</span>
              </div>

              <h3 className={styles.featuredTitle}>O Abismo entre Lei e Prática</h3>

              <p className={styles.cardText}>
                Dados do <abbr title="Instituto Brasileiro de Geografia e Estatística">IBGE</abbr>{' '}
                revelam que 94,9% das pessoas com deficiência vivem em municípios cujos portais têm
                alguma característica de acessibilidade, mas apenas 4,7% contam com conformidade
                completa em todos os critérios avaliados.
              </p>
              <div
                ref={chartRef}
                className={styles.chartBlock}
                role="group"
                aria-label="Comparativo IBGE: 94,9% com acesso parcial contra 4,7% com conformidade integral"
              >
                <div className={styles.metricRow}>
                  <div className={styles.metricMeta}>
                    <span className={styles.metricNumberPrimary}>94,9%</span>
                    <span className={styles.metricLabel}>
                      Municípios com <strong>alguma</strong> característica básica de acessibilidade
                    </span>
                  </div>
                  <div className={styles.barTrack} aria-hidden="true">
                    <div
                      className={styles.barFillPrimary}
                      style={{ width: isChartVisible ? '94.9%' : '0%' }}
                    />
                  </div>
                </div>

                <div className={styles.metricRow}>
                  <div className={styles.metricMeta}>
                    <span className={styles.metricNumberSignal}>4,7%</span>
                    <span className={styles.metricLabel}>
                      Municípios com <strong>conformidade integral</strong> em todos os critérios
                    </span>
                  </div>
                  <div className={styles.barTrack} aria-hidden="true">
                    <div
                      className={styles.barFillSignal}
                      style={{ width: isChartVisible ? '4.7%' : '0%' }}
                    />
                  </div>
                </div>
              </div>

              <p className={styles.statHighlight}>
                94,9% com acesso parcial vs. apenas 4,7% com conformidade integral.
              </p>
            </RevealBlock>

            {/* Dupla Assimétrica Inferior */}
            <ul className={styles.secondaryList}>
              <RevealBlock as="li" className={`${styles.horizontalCard} sinaliza-card`} delayMs={120}>
                <div className={styles.cardSideAccentSignal} aria-hidden="true" />
                <div className={styles.horizontalBody}>
                  <div className={styles.cardHeaderRow}>
                    <span className={styles.monoBadge}>L1 LIBRAS • L2 PORTUGUÊS</span>
                  </div>
                  <h3 className={styles.cardTitle}>Barreira Linguística (L1 vs. L2)</h3>
                  <p className={styles.cardText}>
                    Para grande parte da comunidade surda, a Libras é a língua materna
                    (visuoespacial), enquanto o português escrito é uma segunda língua. Blocos
                    densos de texto, siglas sem explicação e áudios sem legenda bloqueiam a
                    compreensão e prejudicam tradutores automáticos.
                  </p>
                  <p className={styles.statHighlight}>
                    Base legal: Lei Brasileira de Inclusão (Lei nº 13.146/2015).
                  </p>
                </div>
              </RevealBlock>

              <RevealBlock as="li" className={`${styles.horizontalCard} sinaliza-card`} delayMs={180}>
                <div className={styles.cardSideAccentPrimary} aria-hidden="true" />
                <div className={styles.horizontalBody}>
                  <div className={styles.cardHeaderRow}>
                    <span className={styles.monoBadge}>SEMÂNTICA + VLIBRAS</span>
                  </div>
                  <h3 className={styles.cardTitle}>Acessibilidade Além do Widget</h3>
                  <p className={styles.cardText}>
                    Instalar apenas um tradutor flutuante não corrige uma página mal estruturada.
                    Para o VLibras e os leitores de tela funcionarem bem, o código exige marcação
                    semântica, legendas sincronizadas, alertas visuais claros e navegação por
                    teclado.
                  </p>
                  <p className={styles.statHighlight}>
                    Padrões aplicados: WCAG 2.1/2.2 AAA + eMAG 3.1 + ASES.
                  </p>
                </div>
              </RevealBlock>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}