import { AccessibilityBar } from './components/AccessibilityBar/AccessibilityBar';
import { ComparisonLab } from './components/ComparisonLab/ComparisonLab';
import { Header } from './components/Header/Header';
import { HeroSection } from './components/HeroSection/HeroSection';
import { ScenarioSection } from './components/ScenarioSection/ScenarioSection';

export function App() {
  return (
    <div className="min-h-dvh flex flex-col">
      <header>
        <AccessibilityBar />
        <Header />
      </header>

      <main id="conteudo" tabIndex={-1} className="flex-1">
        <HeroSection />
        <ScenarioSection />
        <ComparisonLab />

        {/* Âncoras reservadas para os Blocos 5 e 6 */}
        <section
          id="glossario"
          tabIndex={-1}
          aria-labelledby="titulo-glossario"
          className="max-w-[75rem] w-full mx-auto px-4 py-12 border-b border-[var(--border-subtle)]"
        >
          <h2 id="titulo-glossario" className="text-xl font-bold text-[var(--text-primary)]">
            Bloco 5 — Glossário Técnico em Libras (Em construção)
          </h2>
        </section>

        <section
          id="checklist"
          tabIndex={-1}
          aria-labelledby="titulo-checklist"
          className="max-w-[75rem] w-full mx-auto px-4 py-12"
        >
          <h2 id="titulo-checklist" className="text-xl font-bold text-[var(--text-primary)]">
            Bloco 6 — Checklist para Desenvolvedores (Em construção)
          </h2>
        </section>
      </main>

      <footer
        id="rodape"
        tabIndex={-1}
        className="bg-[var(--bg-utility)] text-[var(--text-utility)] border-t border-[var(--border-utility)] py-8 px-4"
      >
        <div id="sobre-tcc" tabIndex={-1} className="max-w-[75rem] mx-auto text-sm">
          <p>SinalizaWeb — Trabalho de Conclusão de Curso (Sistemas de Informação — UFJF).</p>
        </div>
      </footer>
    </div>
  );
}

export default App;