import { LanguageProvider } from './i18n/LanguageContext.jsx';
import TopBar from './components/TopBar.jsx';
import Hero from './components/Hero.jsx';
import Degree from './components/Degree.jsx';
import Path from './components/Path.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <LanguageProvider>
      <TopBar />
      <main>
        <Hero />
        <Degree />
        <Path />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
