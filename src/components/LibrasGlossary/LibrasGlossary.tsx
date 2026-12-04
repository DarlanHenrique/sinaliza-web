import { useState } from 'react';
import styles from './LibrasGlossary.module.css';

type Category = 'Todos' | 'HTML Semântico' | 'WCAG & eMAG' | 'Multimídia';

interface GlossaryTerm {
  id: string;
  term: string;
  isEnglish?: boolean;
  category: Exclude<Category, 'Todos'>;
  definition: string;
  librasNote: string;
}

const CATEGORIES: readonly Category[] = ['Todos', 'HTML Semântico', 'WCAG & eMAG', 'Multimídia'];

const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {
    id: 'libras',
    term: 'Libras',
    category: 'Multimídia',
    definition:
      'Língua Brasileira de Sinais. É uma língua natural de modalidade visuoespacial, reconhecida oficialmente no Brasil pela Lei nº 10.436/2002.',
    librasNote:
      'Espaço reservado para o sinal de LIBRAS (mãos em configuração de L alternando movimento circular).',
  },
  {
    id: 'closed-caption',
    term: 'Closed Caption',
    isEnglish: true,
    category: 'Multimídia',
    definition:
      'Legenda oculta sincronizada que transcreve não apenas as falas, mas também efeitos sonoros relevantes, música e identificação de quem fala.',
    librasNote:
      'Espaço reservado para a sinalização de LEGENDA OCULTA e descrição sonora visual.',
  },
  {
    id: 'landmarks',
    term: 'Landmarks',
    isEnglish: true,
    category: 'HTML Semântico',
    definition:
      'Regiões estruturais da página (como cabeçalho, navegação, conteúdo principal e rodapé) que organizam a leitura e permitem atalhos rápidos.',
    librasNote:
      'Espaço reservado para a sinalização de ESTRUTURA DA PÁGINA e blocos de navegação.',
  },
  {
    id: 'wai-aria',
    term: 'WAI-ARIA',
    isEnglish: true,
    category: 'HTML Semântico',
    definition:
      'Conjunto de atributos que informam o papel, o estado e as propriedades de componentes dinâmicos (como abas e alertas) para tecnologias assistivas.',
    librasNote:
      'Espaço reservado para a datilologia W-A-I A-R-I-A e sinalização de componentes interativos.',
  },
  {
    id: 'reflow',
    term: 'Reflow',
    isEnglish: true,
    category: 'WCAG & eMAG',
    definition:
      'Capacidade do layout reorganizar textos e botões em coluna única quando o usuário amplia a tela até 400%, evitando rolagem horizontal.',
    librasNote:
      'Espaço reservado para a sinalização de REORGANIZAÇÃO DE TELA e ampliação sem corte.',
  },
  {
    id: 'foco-visivel',
    term: 'Foco Visível',
    category: 'WCAG & eMAG',
    definition:
      'Contorno evidente ao redor do botão, link ou campo selecionado no momento, permitindo que quem navega pelo teclado saiba exatamente onde está.',
    librasNote:
      'Espaço reservado para a sinalização de NAVEGAÇÃO POR TECLADO e destaque visual.',
  },
];

export function LibrasGlossary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [openTermId, setOpenTermId] = useState<string | null>(null);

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

  const handleToggleSign = (id: string) => {
    setOpenTermId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="glossario"
      tabIndex={-1}
      aria-labelledby="titulo-glossario"
      className={styles.section}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Vocabulário Bilíngue</p>
          <h2 id="titulo-glossario" className={styles.title}>
            Glossário Técnico em Libras
          </h2>
          <p className={styles.subtitle}>
            Consulte definições diretas em português claro e abra o cartão de sinalização para
            visualizar o conceito técnico correspondente em Libras.
          </p>
        </header>

        <div className={styles.toolbar}>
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
        </div>

        <p className={styles.resultsBar} role="status" aria-live="polite">
          {filteredTerms.length === 1
            ? '1 termo encontrado.'
            : `${filteredTerms.length} termos encontrados.`}
        </p>

        {filteredTerms.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.termDefinition}>
              Nenhum termo corresponde à busca atual. Tente limpar o campo ou selecionar a
              categoria <strong>Todos</strong>.
            </p>
          </div>
        ) : (
          <ul className={styles.grid}>
            {filteredTerms.map((item) => {
              const isOpen = openTermId === item.id;
              return (
                <li key={item.id} className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.categoryTag}>{item.category}</span>
                  </div>

                  <h3 className={styles.termTitle}>
                    {item.isEnglish ? <span lang="en">{item.term}</span> : item.term}
                  </h3>

                  <p className={styles.termDefinition}>{item.definition}</p>

                  <button
                    type="button"
                    className={styles.signToggleBtn}
                    aria-expanded={isOpen}
                    aria-controls={`sinal-${item.id}`}
                    onClick={() => handleToggleSign(item.id)}
                  >
                    {isOpen ? 'Ocultar sinal em Libras' : 'Ver sinal em Libras'}
                  </button>

                  {isOpen && (
                    <div id={`sinal-${item.id}`} className={styles.signPanel}>
                      <span className={styles.signPanelTitle}>Sinalização em Libras (Protótipo)</span>
                      <span>{item.librasNote}</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}