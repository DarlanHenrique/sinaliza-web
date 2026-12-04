import { useState } from 'react';
import styles from './HeroSection.module.css';

const DEMO_VIDEO_ID = 'zWARLxSSDHI';

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?autoplay=1&rel=0&cc_load_policy=1&hl=pt-BR`;
  const thumbnailUrl = `https://i.ytimg.com/vi/${DEMO_VIDEO_ID}/hqdefault.jpg`;

  return (
    <section aria-labelledby="hero-title" className={styles.section}>
      <div className={styles.container}>
        {/* Coluna Esquerda: Proposta de Valor e Ações */}
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Guia Prático • Acessibilidade para Surdos</span>
          </p>

          <h1 id="hero-title" className={styles.title}>
            Construa interfaces web que respeitam a língua da comunidade surda.
          </h1>

          <p className={styles.description}>
            Para grande parte dos surdos brasileiros, a{' '}
            <abbr title="Língua Brasileira de Sinais">Libras</abbr> é a primeira língua e o
            português escrito atua como segunda língua. Este guia demonstra como unir arquitetura
            visual clara, semântica estrutural e tradução em sinais seguindo{' '}
            <abbr title="Web Content Accessibility Guidelines">WCAG</abbr> nível{' '}
            <abbr title="Nível de conformidade máximo">AAA</abbr>,{' '}
            <abbr title="Modelo de Acessibilidade em Governo Eletrônico">eMAG</abbr> 3.1 e{' '}
            <abbr title="Avaliador e Simulador de Acessibilidade em Sítios">ASES</abbr>.
          </p>

          <div className={styles.actions}>
            <a href="#laboratorio" className={styles.primaryBtn}>
              <span>Testar laboratório Certo vs. Errado</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a href="#glossario" className={styles.secondaryBtn}>
              Explorar glossário em Libras
            </a>
          </div>

          <ul className={styles.pillars} aria-label="Pilares técnicos do guia">
            <li className={styles.pillarItem}>
              <span className={styles.pillarTitle}>Contraste 7:1+ (AAA)</span>
              <span className={styles.pillarDesc}>Leitura confortável e modo alto contraste</span>
            </li>
            <li className={styles.pillarItem}>
              <span className={styles.pillarTitle}>100% Operável por Teclado</span>
              <span className={styles.pillarDesc}>Atalhos eMAG e foco visível em toda a tela</span>
            </li>
            <li className={styles.pillarItem}>
              <span className={styles.pillarTitle}>Bilíngue em Libras</span>
              <span className={styles.pillarDesc}>Sinalização, legendas e português claro</span>
            </li>
          </ul>
        </div>

        {/* Coluna Direita: Player YouTube Sob Demanda + Transcrição */}
        <aside aria-label="Vídeo introdutório sobre acessibilidade web" className={styles.mediaCard}>
          <div className={styles.mediaHeader}>
            <span className={styles.mediaLabel}>Vídeo Introdutório (Protótipo)</span>
            <span className={styles.mediaTag}>WCAG 1.2.6 • eMAG 5.2</span>
          </div>

          <div className={styles.viewport}>
            {!isLoaded ? (
              <button
                type="button"
                className={styles.facadeBtn}
                onClick={() => setIsLoaded(true)}
                aria-label="Reproduzir vídeo: Como usar acessibilidade web no seu projeto front-end na prática"
              >
                <img
                  src={thumbnailUrl}
                  alt=""
                  aria-hidden="true"
                  className={styles.facadeThumb}
                />
                <span className={styles.facadeOverlay}>
                  <span className={styles.playCircle} aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  </span>
                  <span className={styles.facadeText}>Iniciar reprodução do vídeo</span>
                </span>
              </button>
            ) : (
              <iframe
                className={styles.iframe}
                src={embedUrl}
                title="Vídeo: Como usar acessibilidade web no seu projeto front-end na prática"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>

          <p className={styles.mediaNote}>
            <strong>Nota de protótipo:</strong> Vídeo demonstrativo temporário (sem janela de
            Libras) utilizado para validar o player sob demanda. Será substituído pela gravação
            oficial sinalizada em Libras.
          </p>

          <details className={styles.transcript}>
            <summary className={styles.transcriptSummary}>
              <span>Ler resumo e tópicos do vídeo (alternativa textual)</span>
              <span aria-hidden="true">+</span>
            </summary>
            <div className={styles.transcriptBody}>
              <p>
                O vídeo apresenta boas práticas fundamentais de acessibilidade no front-end: uso de
                HTML semântico, definição do atributo <code>lang</code>, textos alternativos em
                imagens, preservação do zoom e do contorno de foco (<code>outline</code>), links
                descritivos, contraste adequado e independência de cores para transmitir informação.
              </p>
            </div>
          </details>

          <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
            {isLoaded ? 'Player de vídeo carregado.' : ''}
          </div>
        </aside>
      </div>
    </section>
  );
}