import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import styles from './ComparisonLab.module.css';
import { useAccessibility } from '../../context/accessibility-context';
import { RevealBlock } from '../Motion/MotionPrimitives';

type ScenarioId = 'multimidia' | 'alertas' | 'texto';

interface ScenarioData {
  id: ScenarioId;
  code: string;
  tabLabel: string;
  badTitle: string;
  badSummary: string;
  goodTitle: string;
  goodSummary: string;
  normativeTitle: string;
  normativeItems: string[];
}

const SYNCED_CAPTIONS = [
  {
    time: '00:04',
    signGloss: 'MATRÍCULA SEMESTRE 2026.2 COMEÇAR SEGUNDA-FEIRA',
    caption: '[Locutor]: As matrículas para o semestre 2026.2 começam na próxima segunda-feira.',
  },
  {
    time: '00:12',
    signGloss: 'PORTAL ACADÊMICO ACESSÍVEL LIBRAS + LEGENDA',
    caption: '[Efeito sonoro: notificação suave] Acesse o portal acadêmico com seu login institucional.',
  },
  {
    time: '00:21',
    signGloss: 'DÚVIDA ATENDIMENTO VÍDEO-CHAMADA LIBRAS',
    caption: '[Locutor]: Em caso de dúvida, o atendimento em Libras funciona das 8h às 18h.',
  },
] as const;

const SCENARIOS: readonly ScenarioData[] = [
  {
    id: 'multimidia',
    code: '01',
    tabLabel: '1. Multimídia e Vídeo',
    badTitle: 'Vídeo institucional apenas com áudio falado',
    badSummary:
      'O player inicia sem legenda sincronizada (CC), não possui intérprete de Libras nem transcrição textual. Usuários surdos ficam completamente excluídos da mensagem.',
    goodTitle: 'Player sob demanda com legenda, Libras e transcrição',
    goodSummary:
      'A reprodução depende da ação do usuário e entrega legenda oculta sincronizada em português, janela dedicada em Libras e controle total de pausa.',
    normativeTitle: 'Critérios aplicados: Multimídia (WCAG AAA, eMAG e ASES)',
    normativeItems: [
      'WCAG 1.2.2 (Nível A) e eMAG Rec. 5.1: Legendas sincronizadas obrigatórias para conteúdo em vídeo com áudio.',
      'WCAG 1.2.6 (Nível AAA): Interpretação em Língua Brasileira de Sinais (Libras) para conteúdo pré-gravado.',
      'WCAG 1.2.8 (Nível AAA) e eMAG Rec. 5.2: Alternativa textual completa (transcrição) adjacente ao player.',
      'ASES RN33 & eMAG Rec. 5.4: Controle total de reprodução pelo usuário, sem autoplay invasivo.',
    ],
  },
  {
    id: 'alertas',
    code: '02',
    tabLabel: '2. Alertas e Feedbacks',
    badTitle: 'Aviso dependente apenas de som ou troca de cor',
    badSummary:
      'Ao enviar um formulário, o sistema emite apenas um bipe sonoro ou muda a borda do campo para vermelho sem texto explicativo nem ícone. Quem não ouve ou tem daltonismo não percebe o erro.',
    goodTitle: 'Alerta visual persistente com ícone, borda e região viva',
    goodSummary:
      'O sistema combina ícone semântico, borda reforçada, mensagem objetiva em português claro e anúncio via role="status" para tecnologias assistivas.',
    normativeTitle: 'Critérios aplicados: Feedback Visual e Sensorial',
    normativeItems: [
      'WCAG 1.4.1 (Nível A) e eMAG Rec. 4.4: A cor nunca deve ser o único meio visual para transmitir informação ou erro.',
      'WCAG 1.3.3 (Nível A): Instruções e alertas não dependem exclusivamente de características sensoriais como som.',
      'WCAG 4.1.3 (Nível AA): Mensagens de status dinâmicas comunicadas via role="status" e aria-live="polite".',
    ],
  },
  {
    id: 'texto',
    code: '03',
    tabLabel: '3. Estrutura Textual e Links',
    badTitle: 'Bloco denso, siglas soltas e links genéricos ("Clique aqui")',
    badSummary:
      'Parágrafos longos sem subtítulos dificultam a leitura em português como segunda língua (L2) e quebram a tradução automática em Libras. Links repetidos como "Saiba mais" confundem a navegação.',
    goodTitle: 'Texto escaneável, siglas expandidas e links autoexplicativos',
    goodSummary:
      'Frases curtas, siglas explicadas com <abbr> na primeira ocorrência e links que descrevem exatamente o destino da navegação.',
    normativeTitle: 'Critérios aplicados: Compreensão e Navegação Textual',
    normativeItems: [
      'eMAG Rec. 3.5 e ASES RN21 (Peso 2): Links devem descrever o destino de forma clara e sucinta, proibindo "clique aqui".',
      'eMAG Rec. 3.12 e WCAG 3.1.4 (Nível AAA): Explicação de siglas e abreviaturas na primeira ocorrência.',
      'eMAG Rec. 3.11 e WCAG 1.4.8 (Nível AAA): Linguagem clara, largura controlada e alinhamento à esquerda para facilitar a leitura.',
    ],
  },
];

export function ComparisonLab() {
  const { reducedMotion } = useAccessibility();
  const [activeTab, setActiveTab] = useState<ScenarioId>('multimidia');

  const [isBadAudioPlaying, setIsBadAudioPlaying] = useState(false);
  const [isGoodVideoPlaying, setIsGoodVideoPlaying] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [captionIndex, setCaptionIndex] = useState(0);

  const [badAlertTriggered, setBadAlertTriggered] = useState(false);
  const [simulatedAlertConfirmed, setSimulatedAlertConfirmed] = useState(false);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!isGoodVideoPlaying) return;
    const interval = window.setInterval(() => {
      setCaptionIndex((prev) => (prev + 1) % SYNCED_CAPTIONS.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [isGoodVideoPlaying]);

  const currentScenario =
    SCENARIOS.find((scenario) => scenario.id === activeTab) ?? SCENARIOS[0];
  const currentCaption = SYNCED_CAPTIONS[captionIndex];

  const resetSimulations = () => {
    setIsBadAudioPlaying(false);
    setIsGoodVideoPlaying(false);
    setBadAlertTriggered(false);
  };

  const handleSelectTab = (id: ScenarioId, index: number) => {
    resetSimulations();
    setActiveTab(id);
    const tabEl = tabRefs.current[index];
    if (tabEl) {
      tabEl.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % SCENARIOS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SCENARIOS.length) % SCENARIOS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = SCENARIOS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      resetSimulations();
      const nextScenario = SCENARIOS[nextIndex];
      setActiveTab(nextScenario.id);
      const nextButton = tabRefs.current[nextIndex];
      if (nextButton) {
        nextButton.focus();
        nextButton.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  };

  return (
    <section
      id="laboratorio"
      tabIndex={-1}
      aria-labelledby="titulo-laboratorio"
      className={styles.section}
    >
      <div className={styles.container}>
        <RevealBlock>
          <header className={styles.header}>
            <p className={styles.eyebrow}>02 • LABORATÓRIO PRÁTICO</p>
            <h2 id="titulo-laboratorio" className={styles.title}>
              Compare na prática: Inacessível vs. Conforme WCAG AAA
            </h2>
            <p className={styles.subtitle}>
              Selecione um cenário abaixo (use as setas esquerda e direita no teclado para alternar)
              e teste as simulações interativas para observar como decisões de interface impactam a
              pessoa surda.
            </p>
          </header>
        </RevealBlock>

        <RevealBlock delayMs={60}>
          {/* Barra de seleção de cenários */}
          <div className={styles.tabWrapper}>
            <div
              role="tablist"
              aria-label="Cenários de comparação prática"
              className={styles.tabList}
            >
              {SCENARIOS.map((scenario, index) => {
                const isSelected = scenario.id === activeTab;
                return (
                  <button
                    key={scenario.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${scenario.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${scenario.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className={styles.tabBtn}
                    onClick={() => handleSelectTab(scenario.id, index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    <span className={styles.tabCode} aria-hidden="true">
                      {scenario.code}
                    </span>
                    <span>{scenario.tabLabel.replace(/^\d+\.\s*/, '')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Painel do cenário ativo */}
          <div
            role="tabpanel"
            id={`panel-${currentScenario.id}`}
            aria-labelledby={`tab-${currentScenario.id}`}
            className={styles.panel}
          >
            <div className={styles.compareGrid}>
              {/* Cartão Esquerdo: Inacessível */}
              <article className={`${styles.cardBad} sinaliza-card`}>
                <div className={styles.cardHeaderBad}>
                  <span className={styles.badge}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                    <span>Inacessível</span>
                  </span>
                  <span className={styles.headerMeta}>Barreira para surdos</span>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{currentScenario.badTitle}</h3>
                  <p className={styles.cardDesc}>{currentScenario.badSummary}</p>

                  <div className={styles.sandbox}>
                    <div className={styles.sandboxTop}>
                      <span className={styles.sandboxLabel}>Simulação do erro comum</span>
                      <span className={styles.sandboxCode}>FALHA WCAG / eMAG</span>
                    </div>

                    {currentScenario.id === 'multimidia' && (
                      <div className={styles.mockPlayerBad}>
                        <div className={styles.badPlayerHeader}>
                          <span className={styles.fileName}>Aviso_Matricula_2026.mp4</span>
                          <span className={styles.timeCode}>
                            {isBadAudioPlaying ? '00:14 / 01:45' : '00:00 / 01:45'}
                          </span>
                        </div>

                        {/* Equalizador visual mostrando som sem alternativa textual */}
                        <div className={styles.visualizerBox}>
                          <div
                            className={`${styles.equalizer} ${
                              isBadAudioPlaying ? styles.equalizerActive : ''
                            }`}
                            aria-hidden="true"
                          >
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                          </div>
                          <p className={styles.noCaptionNotice}>
                            {isBadAudioPlaying
                              ? 'Faixa de áudio em execução sem legenda (CC) e sem intérprete de Libras.'
                              : 'Player parado. Clique abaixo para simular a barreira de áudio puro.'}
                          </p>
                        </div>

                        <button
                          type="button"
                          className={styles.badSimBtn}
                          aria-pressed={isBadAudioPlaying}
                          onClick={() => setIsBadAudioPlaying((prev) => !prev)}
                        >
                          {isBadAudioPlaying
                            ? 'Pausar simulação de áudio'
                            : 'Simular reprodução sem legenda'}
                        </button>
                      </div>
                    )}

                    {currentScenario.id === 'alertas' && (
                      <div className={styles.alertSandbox}>
                        <div
                          className={`${styles.fakeInputBox} ${
                            badAlertTriggered ? styles.fakeInputError : ''
                          }`}
                        >
                          <span>Campo: CPF do estudante (000.000.000-0)</span>
                          {badAlertTriggered && (
                            <span className={styles.soundOnlyTag}>♪ Biip sonoro emitido</span>
                          )}
                        </div>

                        <button
                          type="button"
                          className={styles.badSimBtn}
                          onClick={() => setBadAlertTriggered((prev) => !prev)}
                        >
                          {badAlertTriggered
                            ? 'Limpar simulação'
                            : 'Simular envio com erro (apenas som e cor)'}
                        </button>

                        {badAlertTriggered && (
                          <p className={styles.badFeedbackNote} role="status" aria-live="polite">
                            Apenas um sinal sonoro e uma borda vermelha ocorreram — não há texto
                            informando qual campo falhou nem como corrigir.
                          </p>
                        )}
                      </div>
                    )}

                    {currentScenario.id === 'texto' && (
                      <div className={styles.textSampleBad}>
                        <p className={styles.cardDesc}>
                          Conforme previsto na LBI e no SISP, os editais de assistência estudantil
                          devem ser consultados no portal oficial. Para acessar o documento,{' '}
                          <span className={styles.fakeBadLink}>clique aqui</span> ou{' '}
                          <span className={styles.fakeBadLink}>saiba mais</span>.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>

              {/* Cartão Direito: Conforme WCAG AAA */}
              <article className={`${styles.cardGood} sinaliza-card`}>
                <div className={styles.cardHeaderGood}>
                  <span className={styles.badge}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Conforme WCAG AAA</span>
                  </span>
                  <span className={styles.headerMeta}>eMAG 3.1 • ASES</span>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{currentScenario.goodTitle}</h3>
                  <p className={styles.cardDesc}>{currentScenario.goodSummary}</p>

                  <div className={styles.sandbox}>
                    <div className={styles.sandboxTop}>
                      <span className={styles.sandboxLabel}>Implementação acessível</span>
                      <span className={styles.sandboxCodeGood}>AAA VERIFICADO</span>
                    </div>

                    {currentScenario.id === 'multimidia' && (
                      <div className={styles.mockPlayerGood}>
                        {/* Palco Bilíngue: Área de Cena + Janela de Libras */}
                        <div className={styles.playerStage}>
                          <div className={styles.scenePreview}>
                            <span className={styles.timeCodeGood}>{currentCaption.time} / 01:45</span>
                            <span className={styles.sceneTitle}>Aviso_Matricula_2026.mp4</span>
                            <span className={styles.glossLine}>
                              Glosa Libras: {currentCaption.signGloss}
                            </span>
                          </div>

                          <div
                            className={`${styles.librasWindow} ${
                              isGoodVideoPlaying ? styles.librasWindowActive : ''
                            }`}
                          >
                            <span className={styles.librasWindowTag}>JANELA LIBRAS</span>
                            <svg
                              width="26"
                              height="26"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              focusable="false"
                            >
                              <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                              <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
                              <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
                              <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                            </svg>
                            <span className={styles.librasWindowState}>
                              {isGoodVideoPlaying ? 'Sinalizando' : 'Em espera'}
                            </span>
                          </div>
                        </div>

                        {/* Faixa de Legenda Oculta Sincronizada */}
                        {captionsEnabled && (
                          <div 
                            className={styles.captionPreview} 
                            role={isGoodVideoPlaying ? undefined : 'status'} 
                            aria-live={isGoodVideoPlaying ? 'off' : 'polite'}
                          >
                            <span className={styles.ccTag}>CC</span>
                            <span>{currentCaption.caption}</span>
                          </div>
                        )}

                        {/* Controles Acessíveis do Player */}
                        <div className={styles.playerControls}>
                          <button
                            type="button"
                            className={styles.simActionBtn}
                            aria-pressed={isGoodVideoPlaying}
                            onClick={() => setIsGoodVideoPlaying((prev) => !prev)}
                          >
                            {isGoodVideoPlaying ? 'Pausar demonstração' : 'Reproduzir demonstração'}
                          </button>

                          <button
                            type="button"
                            className={styles.secondaryControlBtn}
                            aria-pressed={captionsEnabled}
                            onClick={() => setCaptionsEnabled((prev) => !prev)}
                          >
                            {captionsEnabled ? 'Ocultar CC' : 'Ativar CC'}
                          </button>

                          <button
                            type="button"
                            className={styles.secondaryControlBtn}
                            onClick={() => {
                              setIsGoodVideoPlaying(false);
                              setCaptionIndex((prev) => (prev + 1) % SYNCED_CAPTIONS.length);
                            }}
                            aria-label="Próxima fala: avançar para a próxima legenda sincronizada">
                            Próxima fala →
                          </button>
                        </div>
                      </div>
                    )}

                    {currentScenario.id === 'alertas' && (
                      <div className={styles.alertSandbox}>
                        <button
                          type="button"
                          className={styles.simActionBtn}
                          onClick={() => setSimulatedAlertConfirmed((prev) => !prev)}
                        >
                          {simulatedAlertConfirmed
                            ? 'Reiniciar simulação de envio'
                            : 'Simular envio de formulário acessível'}
                        </button>

                        {simulatedAlertConfirmed && (
                          <div className={styles.alertSimGood} role="status" aria-live="polite">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              focusable="false"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>
                              Inscrição confirmada! O protocolo #2026-084 foi registrado com sucesso.
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {currentScenario.id === 'texto' && (
                      <div className={styles.textSampleGood}>
                        <p className={styles.cardDesc}>
                          De acordo com a{' '}
                          <abbr title="Lei Brasileira de Inclusão">LBI</abbr>, os editais de
                          assistência estudantil seguem os padrões do{' '}
                          <abbr title="Sistema de Administração dos Recursos de Tecnologia da Informação">
                            SISP
                          </abbr>
                          .{' '}
                          <a href="#checklist" className={styles.goodExampleLink}>
                            Conferir requisitos no checklist para desenvolvedores
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </div>

            {/* Gaveta Técnica Expansível */}
            <details className={styles.criteriaDetails}>
              <summary className={styles.criteriaSummary}>
                <span>{currentScenario.normativeTitle}</span>
                <span aria-hidden="true">+</span>
              </summary>
              <div className={styles.criteriaContent}>
                <ul className={styles.criteriaList}>
                  {currentScenario.normativeItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </details>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}