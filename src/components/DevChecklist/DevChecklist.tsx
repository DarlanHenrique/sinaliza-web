import { useEffect, useMemo, useState } from 'react';
import styles from './DevChecklist.module.css';

interface ChecklistItem {
  id: string;
  label: string;
  standard: string;
}

const CHECKLIST_ITEMS: readonly ChecklistItem[] = [
  {
    id: 'chk-lang',
    label: 'Definir lang="pt-BR" na raiz HTML e marcar termos estrangeiros',
    standard: 'eMAG Rec. 3.1 / 3.2 • WCAG 3.1.1 / 3.1.2 • ASES Peso 3',
  },
  {
    id: 'chk-contrast',
    label: 'Garantir contraste mínimo de 7:1 e oferecer modo Alto Contraste',
    standard: 'WCAG 1.4.6 (Nível AAA) • eMAG Seção 4.2',
  },
  {
    id: 'chk-captions',
    label: 'Incluir legendas ocultas (CC), Libras e transcrição em todos os vídeos',
    standard: 'WCAG 1.2.2 / 1.2.6 / 1.2.8 (AAA) • eMAG Rec. 5.1 / 5.2',
  },
  {
    id: 'chk-keyboard',
    label: 'Validar navegação integral via teclado (Tab, Enter, Setas) com foco visível',
    standard: 'WCAG 2.1.1 / 2.4.7 / 2.4.13 • eMAG Rec. 2.1 / 2.2',
  },
  {
    id: 'chk-links',
    label: 'Substituir links genéricos ("clique aqui") por destinos autoexplicativos',
    standard: 'eMAG Rec. 3.5 • ASES RN21 (Peso 2)',
  },
  {
    id: 'chk-sensory',
    label: 'Não depender apenas de som ou cor para alertas e mensagens de erro',
    standard: 'WCAG 1.3.3 / 1.4.1 • eMAG Rec. 4.4',
  },
  {
    id: 'chk-reflow',
    label: 'Testar zoom de 200% a 400% e largura de 320px sem barra horizontal',
    standard: 'WCAG 1.4.4 / 1.4.10 • eMAG Redimensionamento',
  },
  {
    id: 'chk-vlibras',
    label: 'Integrar o Widget VLibras sem sobrepor textos ou botões interativos',
    standard: 'LBI (Lei nº 13.146/2015) • Suíte VLibras Gov.br',
  },
];

export function DevChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const handleToggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const completedCount = checkedIds.length;
  const totalCount = CHECKLIST_ITEMS.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const checklistTextContent = useMemo(() => {
    const lines = [
      'SINALIZAWEB — CHECKLIST DE ACESSIBILIDADE WEB (WCAG AAA / eMAG 3.1 / ASES)',
      '========================================================================',
      '',
      ...CHECKLIST_ITEMS.map((item, idx) => {
        const mark = checkedIds.includes(item.id) ? '[X]' : '[ ]';
        return `${mark} ${idx + 1}. ${item.label}\n    Norma: ${item.standard}`;
      }),
    ];
    return lines.join('\n');
  }, [checkedIds]);

  const downloadUrl = useMemo(() => {
    const blob = new Blob([checklistTextContent], { type: 'text/plain;charset=utf-8' });
    return URL.createObjectURL(blob);
  }, [checklistTextContent]);

  useEffect(() => {
    return () => {
      URL.revokeObjectURL(downloadUrl);
    };
  }, [downloadUrl]);

  return (
    <section id="checklist" tabIndex={-1} aria-labelledby="titulo-checklist" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Verificação Prática</p>
          <h2 id="titulo-checklist" className={styles.title}>
            Checklist para Desenvolvedores
          </h2>
          <p className={styles.subtitle}>
            Marque os critérios abaixo para acompanhar a revisão de acessibilidade de uma interface
            antes de submetê-la ao validador ASES e aos testes com usuários.
          </p>
        </header>

        <div className={styles.layout}>
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>
              Critérios essenciais de conformidade (8 itens)
            </legend>

            <ul className={styles.checkList}>
              {CHECKLIST_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <li key={item.id} className={styles.checkItem}>
                    <label htmlFor={item.id} className={styles.checkLabel}>
                      <input
                        id={item.id}
                        type="checkbox"
                        className={styles.checkbox}
                        checked={isChecked}
                        onChange={() => handleToggleItem(item.id)}
                      />
                      <span className={styles.checkContent}>
                        <span className={styles.checkTitle}>{item.label}</span>
                        <span className={styles.checkRule}>{item.standard}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>

          <aside aria-label="Resumo do checklist e download" className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Progresso da Verificação</h3>

            <p className={styles.progressText} role="status" aria-live="polite">
              {completedCount} de {totalCount} critérios verificados ({progressPercent}%)
            </p>

            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label="Progresso de critérios marcados"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
            >
              <div className={styles.progressFill} style={{ width: `${progressPercent}%` }} />
            </div>

            <p className={styles.summaryDesc}>
              Você pode baixar uma cópia em texto simples contendo o estado atual da sua lista de
              verificação para usar durante o desenvolvimento.
            </p>

            <a
              href={downloadUrl}
              download="checklist-acessibilidade-sinalizaweb.txt"
              className={styles.downloadBtn}
            >
              Baixar checklist de acessibilidade (TXT, 2 KB)
            </a>

            <button
              type="button"
              className={styles.resetBtn}
              disabled={completedCount === 0}
              onClick={() => setCheckedIds([])}
            >
              Desmarcar todos os itens
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}