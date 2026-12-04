import { useEffect, useState, type MouseEvent } from 'react';
import styles from './AccessibilityBar.module.css';

const FONT_STEP = 12.5;
const MIN_FONT_PERCENT = 87.5;
const DEFAULT_FONT_PERCENT = 100;
const MAX_FONT_PERCENT = 137.5;

const SKIP_LINKS = [
  { id: 'conteudo', label: 'Ir para o conteúdo', key: '1' },
  { id: 'menu', label: 'Ir para o menu', key: '2' },
  { id: 'glossario', label: 'Ir para o glossário', key: '3' },
  { id: 'rodape', label: 'Ir para o rodapé', key: '4' },
] as const;

export function AccessibilityBar() {
  const [fontPercent, setFontPercent] = useState<number>(DEFAULT_FONT_PERCENT);
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    return localStorage.getItem('sinaliza-contrast') === 'high';
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    const saved = localStorage.getItem('sinaliza-motion');
    if (saved) return saved === 'reduced';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [announcement, setAnnouncement] = useState<string>('');

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontPercent}%`;
  }, [fontPercent]);

  useEffect(() => {
    const mode = highContrast ? 'high' : 'default';
    document.documentElement.setAttribute('data-contrast', mode);
    localStorage.setItem('sinaliza-contrast', mode);
  }, [highContrast]);

  useEffect(() => {
    const motion = reducedMotion ? 'reduced' : 'normal';
    document.documentElement.setAttribute('data-motion', motion);
    localStorage.setItem('sinaliza-motion', motion);
  }, [reducedMotion]);

  const handleSkipClick = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    target.focus({ preventScroll: false });
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleDecreaseFont = () => {
    setFontPercent((prev) => {
      const next = Math.max(MIN_FONT_PERCENT, prev - FONT_STEP);
      setAnnouncement(`Tamanho do texto reduzido para ${next}%.`);
      return next;
    });
  };

  const handleResetFont = () => {
    setFontPercent(DEFAULT_FONT_PERCENT);
    setAnnouncement('Tamanho do texto restaurado para 100%.');
  };

  const handleIncreaseFont = () => {
    setFontPercent((prev) => {
      const next = Math.min(MAX_FONT_PERCENT, prev + FONT_STEP);
      setAnnouncement(`Tamanho do texto ampliado para ${next}%.`);
      return next;
    });
  };

  const handleToggleContrast = () => {
    setHighContrast((prev) => {
      const next = !prev;
      setAnnouncement(next ? 'Modo de alto contraste ativado.' : 'Modo de alto contraste desativado.');
      return next;
    });
  };

  const handleToggleMotion = () => {
    setReducedMotion((prev) => {
      const next = !prev;
      setAnnouncement(next ? 'Animações desativadas.' : 'Animações ativadas.');
      return next;
    });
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
              disabled={fontPercent <= MIN_FONT_PERCENT}
              aria-label="Diminuir tamanho do texto"
            >
              A-
            </button>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={handleResetFont}
              disabled={fontPercent === DEFAULT_FONT_PERCENT}
              aria-label="Restaurar tamanho padrão do texto"
            >
              A
            </button>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={handleIncreaseFont}
              disabled={fontPercent >= MAX_FONT_PERCENT}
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