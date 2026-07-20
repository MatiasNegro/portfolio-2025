import { LanguageProvider, useLanguage } from './i18n/LanguageContext.jsx';
import { useReveal } from './hooks/useReveal.js';
import TopBar from './components/TopBar.jsx';
import Masthead from './components/Masthead.jsx';
import Marquee from './components/Marquee.jsx';
import Index from './components/Index.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Colophon from './components/Colophon.jsx';

function Site() {
  const { lang } = useLanguage();
  useReveal(lang);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <TopBar />
      <main>
        <Masthead />
        <Marquee />
        <Index />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Colophon />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
