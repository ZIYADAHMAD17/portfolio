import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { useGitHubRepos } from './hooks/useGitHubRepos';

export function App() {
  const { reposByName, totalPublicRepos, status } = useGitHubRepos();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#101010] text-[#F5F3EE]">
        <div className="editorial-grain" aria-hidden="true" />
        <CustomCursor />
        <Navbar />
        <main>
          <Hero repoCount={totalPublicRepos} repoStatus={status} />
          <About repoCount={totalPublicRepos} />
          <Experience />
          <Projects
            reposByName={reposByName}
            totalPublicRepos={totalPublicRepos}
            repoStatus={status}
          />
          <Skills />
          <Education />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;

