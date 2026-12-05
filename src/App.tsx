import { AccessibilityBar } from './components/AccessibilityBar/AccessibilityBar';
import { ComparisonLab } from './components/ComparisonLab/ComparisonLab';
import { DevChecklist } from './components/DevChecklist/DevChecklist';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { HeroSection } from './components/HeroSection/HeroSection';
import { LibrasGlossary } from './components/LibrasGlossary/LibrasGlossary';
import { ScenarioSection } from './components/ScenarioSection/ScenarioSection';
import { VLibrasWidget } from './components/VLibras/VLibrasWidget';
import { AccessibilityProvider } from './context/AccessibilityContext';

export function App() {
  return (
    <AccessibilityProvider>
      <div className="min-h-dvh flex flex-col">
        <header>
          <AccessibilityBar />
          <Header />
        </header>

        <main id="conteudo" tabIndex={-1} className="flex-1">
          <HeroSection />
          <ScenarioSection />
          <ComparisonLab />
          <LibrasGlossary />
          <DevChecklist />
        </main>

        <Footer />
        <VLibrasWidget />
      </div>
    </AccessibilityProvider>
  );
}

export default App;