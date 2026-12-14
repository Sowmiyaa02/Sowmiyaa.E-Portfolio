import { useState, useCallback } from 'react';
import { DeveloperBackdrop } from './components/DeveloperBackdrop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');

  const handleInquiryTopic = useCallback((topic: string) => {
    setContactSubject(topic);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const y = contactEl.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050B18] text-white selection:bg-[#FF304F] selection:text-white">
      {/* Continuous Animated Developer-Themed Background */}
      <DeveloperBackdrop />

      {/* Sticky Horizontal Top Navigation Bar */}
      <Navbar />

      {/* Continuous Vertical Scrolling Portfolio Flow */}
      <main className="relative z-10">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Projects onDiscussProject={handleInquiryTopic} />
        <Services onSelectService={handleInquiryTopic} />
        <Experience />
        <Contact initialSubject={contactSubject} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
