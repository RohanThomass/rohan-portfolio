import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Pipeline from '@/components/Pipeline';
import Projects from '@/components/Projects';
import GithubStats from '@/components/GithubStats';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Pipeline />
      <Projects />
      <GithubStats />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
