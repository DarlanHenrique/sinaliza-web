import { useRef, useState, type KeyboardEvent } from 'react';
import styles from './ComparisonLab.module.css';

type ScenarioId = 'multimidia' | 'alertas' | 'texto';

interface ScenarioData {
  id: ScenarioId;
  tabLabel: string;
  badTitle: string;
  badSummary: string;
  goodTitle: string;
  goodSummary: string;
  normativeTitle: string;
  normativeItems: string[];
}

const SCENARIOS: readonly ScenarioData[] = [
  {
    id: 'multimidia',
    tabLabel: '1. Multimídia e Vídeo',
    badTitle: 'Vídeo institucional apenas com áudio falado',
    badSummary:
      'O player inicia sozinho, não oferece legendas sincronizadas (CC), não possui intérprete de Libras nem transcrição textual. Usuários surdos ficam completamente excluídos da mensagem.',
    goodTitle: 'Player sob demanda com legenda, Libras e transcrição',
    goodSummary:
      'A reprodução depende da ação do usuário e entrega legenda oculta sincronizada em português, janela dedicada em Libras e transcrição completa abaixo do vídeo.',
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
    tabLabel: '2. Alertas e Feedbacks',
    badTitle: 'Aviso dependente apenas de som ou troca de cor',
    badSummary:
      'Ao enviar um formulário, o sistema emite apenas um bipe sonoro ou muda a borda do campo para vermelho sem texto explicativo nem ícone. Quem não ouve ou tem daltonismo não percebe o estado.',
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
    tabLabel: '3. Estrutura Textual e Links',
    badTitle: 'Bloco denso, siglas soltas e links genéricos ("Clique aqui")',
    badSummary:
      'Parágrafos longos sem subtítulos dificultam a leitura em português como segunda língua (L2) e quebram a tradução automática em Libras. Links repetidos como "Saiba mais" confundem a navegação.',
    goodTitle: 'Texto escaneável, siglas expandidas e links autoexplicativos',
    goodSummary:
      'Frases curtas (até 65 caracteres por linha), listas objetivas, siglas explicadas com <abbr> e links que descrevem exatamente o destino.',
    normativeTitle: 'Critérios aplicados: Compreensão e Navegação Textual',
    normativeItems: [
      'eMAG Rec. 3.5 e ASES RN21 (Peso 2): Links devem descrever o destino de forma clara e sucinta, proibindo "clique aqui".',
      'eMAG Rec. 3.12 e WCAG 3.1.4 (Nível AAA): Explicação de siglas e abreviaturas na primeira ocorrência.',
      'eMAG Rec. 3.11 e WCAG 1.4.8 (Nível AAA): Linguagem clara, largura controlada e alinhamento à esquerda para facilitar a leitura.',
    ],
  },
];

export function ComparisonLab() {
  const [activeTab, setActiveTab] = useState<ScenarioId>('multimidia');
  const [simulatedAlertConfirmed, setSimulatedAlertConfirmed] = useState<boolean>(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const currentScenario =
    SCENARIOS.find((scenario) => scenario.id === activeTab) ?? SCENARIOS[0];

  const handleSelectTab = (id: ScenarioId, index: number) => {
    setActiveTab(id);
    const tabEl = tabRefs.current[index];
    if (tabEl) {
      tabEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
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
      const nextScenario = SCENARIOS[nextIndex];
      setActiveTab(nextScenario.id);
      const nextButton = tabRefs.current[nextIndex];
      if (nextButton) {
        nextButton.focus();
        nextButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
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
        <header className={styles.header}>
          <p className={styles.eyebrow}>Laboratório Prático</p>
          <h2 id="titulo-laboratorio" className={styles.title}>
            Compare na prática: Inacessível vs. Conforme WCAG AAA
          </h2>
          <p className={styles.subtitle}>
            Selecione um cenário abaixo (use as setas esquerda e direita no teclado para alternar)
            e compare como pequenas decisões de interface transformam a experiência da pessoa
            surda.
          </p>
        </header>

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
                  <span>{scenario.tabLabel}</span>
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
          tabIndex={0}
          className={styles.panel}
        >
          <div className={styles.compareGrid}>
            {/* Cartão Esquerdo: Inacessível */}
            <article className={styles.cardBad}>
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
                <span>Barreira para surdos</span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{currentScenario.badTitle}</h3>
                <p className={styles.cardDesc}>{currentScenario.badSummary}</p>

                <div className={styles.sandbox}>
                  <span className={styles.sandboxLabel}>Simulação do erro comum</span>

                  {currentScenario.id === 'multimidia' && (
                    <div className={styles.mockPlayerBad}>
                      <span>Aviso_Matricula_2026.mp4 (Som ativo, sem legenda e sem Libras)</span>
                      <span aria-hidden="true">01:45</span>
                    </div>
                  )}

                  {currentScenario.id === 'alertas' && (
                    <div className={styles.alertSimBad}>
                      <span>
                        Apenas um sinal sonoro de alerta foi emitido e a borda ficou colorida, sem
                        texto explicando o que aconteceu.
                      </span>
                    </div>
                  )}

                  {currentScenario.id === 'texto' && (
                    <div>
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
            <article className={styles.cardGood}>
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
                <span>eMAG 3.1 • ASES</span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{currentScenario.goodTitle}</h3>
                <p className={styles.cardDesc}>{currentScenario.goodSummary}</p>

                <div className={styles.sandbox}>
                  <span className={styles.sandboxLabel}>Implementação acessível</span>

                  {currentScenario.id === 'multimidia' && (
                    <div className={styles.mockPlayerGood}>
                      <span className={styles.librasBadge}>Janela de Libras ativa</span>
                      <p className={styles.captionPreview}>
                        [Legenda CC]: As matrículas para o semestre 2026.2 começam na próxima
                        segunda-feira pelo portal acadêmico.
                      </p>
                    </div>
                  )}

                  {currentScenario.id === 'alertas' && (
                    <>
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
                    </>
                  )}

                  {currentScenario.id === 'texto' && (
                    <div>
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
      </div>
    </section>
  );
}