import { ThemeProvider } from './hooks/ThemeContext.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import TopBar from './components/TopBar.jsx';
import System from './components/System.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

/** `lang` serve solo a chi genera l'HTML: nel browser la dice l'indirizzo. */
export default function App({ lang }) {
  return (
    <ThemeProvider>
      <LanguageProvider initial={lang}>
        <TopBar />
        <main id="contenuto">
          <System />
          <Experience />
          <Education />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </LanguageProvider>
    </ThemeProvider>
  );
}
