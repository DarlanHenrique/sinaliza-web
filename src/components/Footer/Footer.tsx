import { useRef } from 'react';
import styles from './Footer.module.css';

export function Footer() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const currentYear = new Date().getFullYear();

  const handleOpenDialog = () => {
    dialogRef.current?.showModal();
  };

  const handleCloseDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <footer id="rodape" tabIndex={-1} className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Coluna 1: Sobre o SinalizaWeb */}
          <div id="sobre-tcc" tabIndex={-1}>
            <h2 className={styles.colTitle}>SinalizaWeb</h2>
            <p className={styles.colText}>
              Guia prático e instrucional sobre desenvolvimento web acessível voltado para a
              comunidade surda, construído sob as diretrizes da WCAG nível AAA, do eMAG 3.1 e
              validado pelo ASES.
            </p>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="https://github.com/darlanhenrique/sinaliza-web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  Código-fonte aberto no GitHub (abre em nova aba)
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 2: Mapa do Site e Declaração */}
          <div>
            <h2 className={styles.colTitle}>Mapa do Site</h2>
            <ul className={styles.linkList}>
              <li>
                <a href="#conteudo" className={styles.footerLink}>
                  Início e Apresentação
                </a>
              </li>
              <li>
                <a href="#cenario" className={styles.footerLink}>
                  O Cenário da Acessibilidade
                </a>
              </li>
              <li>
                <a href="#laboratorio" className={styles.footerLink}>
                  Laboratório Certo vs. Errado
                </a>
              </li>
              <li>
                <a href="#glossario" className={styles.footerLink}>
                  Glossário Técnico em Libras
                </a>
              </li>
              <li>
                <a href="#checklist" className={styles.footerLink}>
                  Checklist para Desenvolvedores
                </a>
              </li>
              <li>
                <button type="button" className={styles.dialogBtn} onClick={handleOpenDialog}>
                  Declaração de Acessibilidade deste site
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Base Normativa */}
          <div>
            <h2 className={styles.colTitle}>Normativas e Ferramentas</h2>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="https://emag.governoeletronico.gov.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  eMAG — Modelo de Acessibilidade (abre em nova aba)
                </a>
              </li>
              <li>
                <a
                  href="https://www.w3.org/TR/WCAG22/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  <span lang="en">
                    W3C WCAG 2.2 Specification <span lang="pt-BR">(abre em nova aba)</span> 
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  Suíte VLibras — Gov.br (abre em nova aba)
                </a>
              </li>
              <li>
                <a
                  href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  Lei Brasileira de Inclusão — LBI (abre em nova aba)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {currentYear} SinalizaWeb • Darlan Silva. Código sob Licença MIT.
          </p>
        </div>
      </div>

      {/* Modal Nativo de Declaração de Acessibilidade */}
      <dialog
        ref={dialogRef}
        aria-labelledby="dialog-a11y-title"
        className={styles.dialog}
        onClick={(e) => {
          if (e.target === dialogRef.current) handleCloseDialog();
        }}
      >
        <div className={styles.dialogInner}>
          <div className={styles.dialogHeader}>
            <h2 id="dialog-a11y-title" className={styles.dialogTitle}>
              Declaração de Acessibilidade
            </h2>
            <button type="button" className={styles.closeBtn} onClick={handleCloseDialog}>
              Fechar
            </button>
          </div>

          <div className={styles.dialogBody}>
            <p>
              O <strong>SinalizaWeb</strong> foi desenvolvido seguindo as recomendações do{' '}
              <strong>eMAG 3.1</strong> e os critérios de sucesso da <strong>WCAG</strong> até o
              nível <strong>AAA</strong>.
            </p>
            <ul className={styles.dialogList}>
              <li>
                <strong>Atalhos de teclado padronizados (eMAG):</strong> Tecla <code>1</code> (ir
                para o conteúdo), <code>2</code> (ir para o menu), <code>3</code> (ir para o
                glossário) e <code>4</code> (ir para o rodapé).
              </li>
              <li>
                <strong>Ergonomia visual:</strong> Controles no topo para ampliar/reduzir texto,
                alternar para Alto Contraste (preto e amarelo/branco) e desativar animações.
              </li>
              <li>
                <strong>Tradução em Libras:</strong> Integração nativa com o Widget VLibras na
                lateral direita da tela e glossário técnico bilíngue.
              </li>
            </ul>
          </div>
        </div>
      </dialog>
    </footer>
  );
}