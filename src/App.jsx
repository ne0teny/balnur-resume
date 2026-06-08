import { LivingBackground } from './components/LivingBackground/LivingBackground';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Metrics } from './components/Metrics/Metrics';
import { Profile } from './components/Profile/Profile';
import { Experience } from './components/Experience/Experience';
import { Education } from './components/Education/Education';
import { Skills } from './components/Skills/Skills';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';

function App() {
  return (
    <div className="app">
      <LivingBackground />
      <Header />
      <main className="app__main">
        <Hero />
        <Metrics />
        <Profile />
        <Experience />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
