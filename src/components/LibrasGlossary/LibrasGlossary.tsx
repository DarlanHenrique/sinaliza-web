import { useEffect, useState } from 'react';
import styles from './LibrasGlossary.module.css';
import { useAccessibility } from '../../context/accessibility-context';
import { RevealBlock } from '../Motion/MotionPrimitives';

type Category = 'Todos' | 'HTML Semântico' | 'WCAG & eMAG' | 'Multimídia';

interface GlossaryTerm {
  id: string;
  code: string;
  term: string;
  isEnglish?: boolean;
  category: Exclude<Category, 'Todos'>;
  normativeRef: string;
  definition: string;
  handshape: string;
  location: string;
  movement: string;
  librasNote: string;
}

const CATEGORIES: readonly Category[] = ['Todos', 'HTML Semântico', 'WCAG & eMAG', 'Multimídia'];

const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {
    id: 'libras',
    code: '01',
    term: 'Libras',
    category: 'Multimídia',
    normativeRef: 'Lei nº 10.436/2002 • LBI Art. 73',
    definition:
      'Língua Brasileira de Sinais. É uma língua natural de modalidade visuoespacial, com estrutura gramatical própria, reconhecida oficialmente como meio legal de comunicação da comunidade surda no Brasil.',
    handshape: 'Ambas as mãos em configuração de "L" (polegar e indicador estendidos)',
    location: 'Espaço neutro à frente do tronco',
    movement: 'Movimento circular alternado entre as duas mãos',
    librasNote:
      'Palco reservado para o vídeo oficial do sinal de LIBRAS gravado com intérprete humano em fundo neutro.',
  },
  {
    id: 'closed-caption',
    code: '02',
    term: 'Closed Caption',
    isEnglish: true,
    category: 'Multimídia',
    normativeRef: 'WCAG 1.2.2 (A) • eMAG Rec. 5.1',
    definition:
      'Legenda oculta sincronizada que transcreve não apenas os diálogos falados, mas também efeitos sonoros relevantes, trilha musical e identificação de quem está falando.',
    handshape: 'Mão dominante em configuração de "C" deslizando sobre a palma de apoio',
    location: 'Parte inferior do campo visual',
    movement: 'Deslocamento horizontal da esquerda para a direita representando a faixa de texto',
    librasNote:
      'Palco reservado para a sinalização de LEGENDA OCULTA e descrição sonora visual.',
  },
  {
    id: 'landmarks',
    code: '03',
    term: 'Landmarks',
    isEnglish: true,
    category: 'HTML Semântico',
    normativeRef: 'WCAG 1.3.1 (A) • eMAG Rec. 1.8',
    definition:
      'Regiões estruturais da página HTML5 (como cabeçalho, navegação, conteúdo principal e rodapé) que organizam a leitura e permitem saltos diretos por teclado e leitor de tela.',
    handshape: 'Mãos abertas em "B" delimitando blocos verticais e horizontais',
    location: 'Espaço neutro frontal organizado em quadrantes',
    movement: 'Marcação sequencial de topo, centro e base da interface',
    librasNote:
      'Palco reservado para a sinalização de ESTRUTURA DA PÁGINA e blocos semânticos.',
  },
  {
    id: 'wai-aria',
    code: '04',
    term: 'WAI-ARIA',
    isEnglish: true,
    category: 'HTML Semântico',
    normativeRef: 'WCAG 4.1.2 (A) • W3C ARIA 1.2',
    definition:
      'Conjunto de atributos HTML que comunicam o papel, o estado (aberto, selecionado, ocupado) e as propriedades de componentes dinâmicos para tecnologias assistivas.',
    handshape: 'Datilologia W-A-I seguida de A-R-I-A e sinal composto de conexão',
    location: 'Espaço neutro à altura do ombro',
    movement: 'Soletração rítmica seguida de encaixe entre duas mãos',
    librasNote:
      'Palco reservado para a datilologia W-A-I A-R-I-A e sinalização de estados dinâmicos.',
  },
  {
    id: 'reflow',
    code: '05',
    term: 'Reflow',
    isEnglish: true,
    category: 'WCAG & eMAG',
    normativeRef: 'WCAG 1.4.10 (AA) • eMAG Rec. 4.3',
    definition:
      'Capacidade do layout reorganizar textos e botões em coluna única quando o usuário amplia a tela até 400% (largura de 320px), evitando rolagem horizontal.',
    handshape: 'Mãos paralelas que se reorganizam de horizontal para empilhamento vertical',
    location: 'Espaço neutro frontal',
    movement: 'Transição fluida de duas colunas para coluna única',
    librasNote:
      'Palco reservado para a sinalização de REORGANIZAÇÃO DE TELA e ampliação sem corte.',
  },
  {
    id: 'foco-visivel',
    code: '06',
    term: 'Foco Visível',
    category: 'WCAG & eMAG',
    normativeRef: 'WCAG 2.4.7 / 2.4.13 (AAA) • eMAG Rec. 2.1',
    definition:
      'Contorno evidente de alto contraste ao redor do botão, link ou campo selecionado no momento, permitindo que quem navega pelo teclado saiba exatamente onde está.',
    handshape: 'Indicador apontando com precisão para um ponto delimitado pela mão de apoio',
    location: 'Espaço neutro frontal',
    movement: 'Salto discreto entre pontos sequenciais com destaque visual',
    librasNote:
      'Palco reservado para a sinalização de NAVEGAÇÃO POR TECLADO e destaque visual.',
  },
];

export function LibrasGlossary() {
  const { reducedMotion } = useAccessibility();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [selectedTermId, setSelectedTermId] = useState<string>(GLOSSARY_TERMS[0].id);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (!isTransitioning) return;
    const timer = window.setTimeout(() => {
      setIsTransitioning(false);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [isTransitioning]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTerms = GLOSSARY_TERMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Todos' || item.category === selectedCategory;
    const matchesQuery =
      normalizedQuery === '' ||
      item.term.toLowerCase().includes(normalizedQuery) ||
      item.definition.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const activeTerm =
    filteredTerms.find((item) => item.id === selectedTermId) ?? filteredTerms[0] ?? null;

  const handleSelectTerm = (id: string) => {
    if (activeTerm?.id === id) return;
    setSelectedTermId(id);
    if (!reducedMotion) {
      setIsTransitioning(true);
    }
  };

  return (
    <section
      id="glossario"
      tabIndex={-1}
      aria-labelledby="titulo-glossario"
      className={`${styles.section} surface-architectural-grid`}
    >
      <div className={styles.container}>
        <RevealBlock>
          <header className={styles.header}>
            <p className={styles.eyebrow}>03 • VOCABULÁRIO BILÍNGUE</p>
            <h2 id="titulo-glossario" className={styles.title}>
              Glossário Técnico em Libras
            </h2>
            <p className={styles.subtitle}>
              Selecione um termo técnico na lista à esquerda para consultar sua definição em
              português claro e visualizar os parâmetros de sinalização em Libras no painel ao lado.
            </p>
          </header>
        </RevealBlock>

        <RevealBlock delayMs={50}>
          <search aria-label="Filtrar termos do glossário" className={styles.toolbar}>
            <div className={styles.searchField}>
              <label htmlFor="busca-glossario" className={styles.searchLabel}>
                Buscar termo técnico
              </label>
              <input
                id="busca-glossario"
                type="search"
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ex.: Libras, Landmarks, Reflow..."
              />
            </div>

            <div className={styles.filterGroup} role="group" aria-label="Filtrar termos por categoria">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={styles.filterBtn}
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </search>
        </RevealBlock>

        <p className={styles.resultsBar} role="status" aria-live="polite">
          {filteredTerms.length === 1
            ? '1 termo encontrado.'
            : `${filteredTerms.length} termos encontrados.`}
        </p>

        {!activeTerm ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyText}>
              Nenhum termo corresponde à busca atual. Tente limpar o campo ou selecionar a
              categoria <strong>Todos</strong>.
            </p>
          </div>
        ) : (
          <div className={styles.splitWorkspace}>
            {/* Coluna Esquerda: Índice de Termos */}
            <ul className={styles.termList} aria-label="Lista de termos técnicos do glossário">
              {filteredTerms.map((item) => {
                const isSelected = activeTerm.id === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`${styles.termRowBtn} sinaliza-card`}
                      aria-pressed={isSelected}
                      onClick={() => handleSelectTerm(item.id)}
                    >
                      <span className={styles.termCode} aria-hidden="true">
                        {item.code}
                      </span>

                      <span className={styles.termRowMain}>
                        <span className={styles.termRowTitle}>
                          {item.isEnglish ? <span lang="en">{item.term}</span> : item.term}
                        </span>
                        <span className={styles.termRowCategory}>{item.category}</span>
                      </span>

                      <span className={styles.termRowArrow} aria-hidden="true">
                        →
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Coluna Direita: Ficha Bilíngue Detalhada */}
            <article
              className={`${styles.detailCard} sinaliza-card`}
              aria-busy={isTransitioning}
            >
              <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                {!isTransitioning && activeTerm
                  ? `Termo selecionado: ${activeTerm.term}, categoria ${activeTerm.category}.`
                  : ''}
              </div>
              {isTransitioning ? (
                <div role="status" className={styles.skeletonWrapper}>
                  <span className="sr-only">Carregando ficha em Libras...</span>
                  <div className={styles.skeletonBadge} aria-hidden="true" />
                  <div className={styles.skeletonTitle} aria-hidden="true" />
                  <div className={styles.skeletonText} aria-hidden="true" />
                  <div className={styles.skeletonStage} aria-hidden="true" />
                </div>
              ) : (
                <>
                  <div className={styles.detailHeader}>
                    <span className={styles.categoryTag}>{activeTerm.category}</span>
                    <span className={styles.normativeBadge}>{activeTerm.normativeRef}</span>
                  </div>

                  <h3 className={styles.detailTitle}>
                    {activeTerm.isEnglish ? (
                      <span lang="en">{activeTerm.term}</span>
                    ) : (
                      activeTerm.term
                    )}
                  </h3>

                  <p className={styles.detailDefinition}>{activeTerm.definition}</p>

                  {/* Quadro Visuoespacial em Libras */}
                  <div className={styles.signStage}>
                    <div className={styles.signStageHeader}>
                      <span className={styles.signStageLabel}>
                        PARÂMETROS DE SINALIZAÇÃO EM LIBRAS
                      </span>
                      <span className={styles.prototypeChip}>PROTÓTIPO VISUAL</span>
                    </div>

                    <div className={styles.signVisualRow}>
                      <div className={styles.signIconFrame} aria-hidden="true">
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          focusable="false"
                        >
                          <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                          <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
                          <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
                          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                        </svg>
                      </div>
                      <p className={styles.signNoteText}>{activeTerm.librasNote}</p>
                    </div>

                    <dl className={styles.paramList}>
                      <div className={styles.paramItem}>
                        <dt className={styles.paramTerm}>Configuração de Mão</dt>
                        <dd className={styles.paramDesc}>{activeTerm.handshape}</dd>
                      </div>
                      <div className={styles.paramItem}>
                        <dt className={styles.paramTerm}>Ponto de Articulação</dt>
                        <dd className={styles.paramDesc}>{activeTerm.location}</dd>
                      </div>
                      <div className={styles.paramItem}>
                        <dt className={styles.paramTerm}>Movimento</dt>
                        <dd className={styles.paramDesc}>{activeTerm.movement}</dd>
                      </div>
                    </dl>
                  </div>
                </>
              )}
            </article>
          </div>
        )}
      </div>
    </section>
  );
}