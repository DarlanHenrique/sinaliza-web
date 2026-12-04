import styles from './Header.module.css';

const NAV_ITEMS = [
  { href: '#cenario', label: 'O Cenário' },
  { href: '#laboratorio', label: 'Laboratório Prático' },
  { href: '#glossario', label: 'Glossário em Libras' },
  { href: '#checklist', label: 'Checklist Dev' },
  { href: '#sobre-tcc', label: 'Sobre o TCC' },
] as const;

export function Header() {
  return (
    <div className={styles.header}>
      <div className={styles.container}>
        <a href="#conteudo" className={styles.brand}>
          <span className={styles.logoMark} aria-hidden="true">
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
              <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
              <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
              <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
              <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
            </svg>
          </span>

          <span className={styles.brandText}>
            <span className={styles.brandName}>SinalizaWeb</span>
            <span className={styles.brandBadge}>WCAG AAA • eMAG 3.1</span>
          </span>
        </a>

        <nav id="menu" tabIndex={-1} aria-label="Navegação principal">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}