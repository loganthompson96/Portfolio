import Contact from './components/Contact.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Motion from './components/Motion.jsx';
import Projects from './components/Projects.jsx';
import Scene from './components/Scene.jsx';
import TideJump from './components/TideJump.jsx';

export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Education />
      </main>
      <Contact />
      <Scene />
      <TideJump />
      <Motion />
    </div>
  );
}
