import Background from './components/Background';
import Hero from './components/Hero';
import Experience from './components/experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/contact';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Background />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
