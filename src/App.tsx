import { AccessibilityBar } from './components/AccessibilityBar/AccessibilityBar';

export function App() {
  return (
    <div className="min-h-dvh flex flex-col">
      <header>
        <AccessibilityBar />
        {/* Bloco 1: Header principal entrará aqui */}
        <nav
          id="menu"
          tabIndex={-1}
          aria-label="Navegação principal"
          className="max-w-[75rem] w-full mx-auto px-4 py-4 border-b border-[var(--border-subtle)]"
        >
          <span className="font-bold text-lg text-[var(--text-primary)]">
            SinalizaWeb — Estrutura Base
          </span>
        </nav>
      </header>

      <main id="conteudo" tabIndex={-1} className="flex-1 max-w-[75rem] w-full mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Guia Prático de Acessibilidade Web para a Comunidade Surda
        </h1>
        <p className="mt-4 max-w-[65ch] text-[var(--text-secondary)]">
          Estrutura inicial validada para navegação por teclado, redimensionamento proporcional,
          alto contraste e conformidade com WCAG AAA, eMAG 3.1 e ASES.
        </p>

        {/* Âncora reservada para o Bloco 5 (Glossário em Libras) */}
        <section id="glossario" tabIndex={-1} aria-labelledby="titulo-glossario" className="mt-16">
          <h2 id="titulo-glossario" className="text-xl font-semibold text-[var(--text-primary)]">
            Glossário Técnico em Libras (Em construção)
          </h2>
        </section>
      </main>

      <footer
        id="rodape"
        tabIndex={-1}
        className="bg-[var(--bg-utility)] text-[var(--text-utility)] border-t border-[var(--border-utility)] py-8 px-4"
      >
        <div className="max-w-[75rem] mx-auto text-sm">
          <p>SinalizaWeb — Trabalho de Conclusão de Curso (Sistemas de Informação — UFJF).</p>
        </div>
      </footer>
    </div>
  );
}

export default App;