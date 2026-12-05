import { useState, type MouseEvent } from 'react';
import styles from './AccessibilityBar.module.css';
import { FONT_STEPS, useAccessibility } from '../../context/accessibility-context';

const MIN_FONT_SCALE = FONT_STEPS[0];
const DEFAULT_FONT_SCALE = 1;
const MAX_FONT_SCALE = FONT_STEPS[FONT_STEPS.length - 1];

const SKIP_LINKS = [
  { id: 'conteudo', label: 'Ir para o conteúdo', key: '1' },
  { id: 'menu', label: 'Ir para o menu', key: '2' },
  { id: 'busca-glossario', label: 'Ir para a busca', key: '3' },
  { id: 'rodape', label: 'Ir para o rodapé', key: '4' },
] as const;

export function AccessibilityBar() {
  const {
    highContrast,
    reducedMotion,
    fontScale,
    toggleHighContrast,
    toggleReducedMotion,
    increaseFont,
    decreaseFont,
    resetFont,
  } = useAccessibility();

  const [announcement, setAnnouncement] = useState<string>('');

  const handleSkipClick = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    target.focus({ preventScroll: false });
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleDecreaseFont = () => {
    const idx = FONT_STEPS.indexOf(fontScale);
    if (idx <= 0) return;
    const nextScale = FONT_STEPS[idx - 1];
    decreaseFont();
    setAnnouncement(`Tamanho do texto reduzido para ${Math.round(nextScale * 1000) / 10}%.`);
  };

  const handleResetFont = () => {
    resetFont();
    setAnnouncement('Tamanho do texto restaurado para 100%.');
  };

  const handleIncreaseFont = () => {
    const idx = FONT_STEPS.indexOf(fontScale);
    if (idx >= FONT_STEPS.length - 1) return;
    const nextScale = FONT_STEPS[idx + 1];
    increaseFont();
    setAnnouncement(`Tamanho do texto ampliado para ${Math.round(nextScale * 1000) / 10}%.`);
  };

  const handleToggleContrast = () => {
    const next = !highContrast;
    toggleHighContrast();
    setAnnouncement(
      next ? 'Modo de alto contraste ativado.' : 'Modo de alto contraste desativado.',
    );
  };

  const handleToggleMotion = () => {
    const next = !reducedMotion;
    toggleReducedMotion();
    setAnnouncement(next ? 'Animações desativadas.' : 'Animações ativadas.');
  };

  return (
    <div className={styles.bar}>
      <div className={styles.container}>
        <nav aria-label="Atalhos de acessibilidade">
          <ul className={styles.list}>
            {SKIP_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  accessKey={item.key}
                  className={styles.skipLink}
                  onClick={(e) => handleSkipClick(e, item.id)}
                >
                  <span>{item.label}</span>
                  <kbd className={styles.kbd} aria-hidden="true">
                    {item.key}
                  </kbd>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.controls} role="group" aria-label="Controles visuais e de movimento">
          <div className={styles.fontGroup}>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={handleDecreaseFont}
              disabled={fontScale <= MIN_FONT_SCALE}
              aria-label="Diminuir tamanho do texto"
            >
              A-
            </button>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={handleResetFont}
              disabled={fontScale === DEFAULT_FONT_SCALE}
              aria-label="Restaurar tamanho padrão do texto"
            >
              A
            </button>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={handleIncreaseFont}
              disabled={fontScale >= MAX_FONT_SCALE}
              aria-label="Aumentar tamanho do texto"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            className={styles.controlBtn}
            aria-pressed={highContrast}
            onClick={handleToggleContrast}
          >
            Alto Contraste
          </button>

          <button
            type="button"
            className={styles.controlBtn}
            aria-pressed={reducedMotion}
            onClick={handleToggleMotion}
          >
            {reducedMotion ? 'Animações: Desativadas' : 'Desativar Animações'}
          </button>
        </div>
      </div>

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </div>
  );
}