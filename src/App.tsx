import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import ValueStrip from './components/ValueStrip';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Approach from './components/Approach';
import Contact from './components/Contact';
import Footer from './components/Footer';

type Theme = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    return savedTheme === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <div
      data-theme={theme}
      className="app-shell"
    >
      <Nav theme={theme} onToggleTheme={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <ValueStrip />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
