import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Printer } from 'lucide-react';
import { PERSONAL_INFO, SKILL_GROUPS, EXPERIENCES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => window.print();

  const handleDownload = () => {
    const resumeText = `
SOWMIYAA E.
MERN Stack Developer | Web Developer | Digital Marketer
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone} | Location: ${PERSONAL_INFO.location}
GitHub: ${PERSONAL_INFO.socials.github.url} | LinkedIn: ${PERSONAL_INFO.socials.linkedin.url}

PROFESSIONAL SUMMARY
${PERSONAL_INFO.aboutText.join('\n\n')}

EDUCATION
• Bachelor of Engineering (B.E.) in Computer Science and Engineering
  M.A.M. College of Engineering, Tamil Nadu, India

WORK EXPERIENCE & LEADERSHIP
• Co-Founder | SoRa Innovative Solution
  - Led end-to-end design and front-end development for commercial client websites.
  - Formulated brand identity guidelines, marketing strategies, and digital solutions.

• AI/ML Internship | Novitech
• Web Development Internship | CodeBind
• Web Development Internship | MindIT
• Full-Stack Development Training (6-Month Program)

SELECTED PROJECTS
1. Skyfly International Pvt. Ltd. (https://www.skyflyintl.com/)
2. VY Enterprises (https://www.vyenterprises.in)
3. SoRa Innovative Solution (https://sora-innovative-solution.lovable.app)
4. Blush Theory Art (https://blush-theory-art-studio.lovable.app)
5. Skyfly India (https://india-skyfly-lovable.app)
6. Client Portfolio Website (https://rathi-portfolio.lovable.app)

TECHNICAL SKILLS
• Frontend: HTML5, CSS3, JavaScript (ES6+), React.js, Bootstrap, Tailwind CSS
• Backend: Node.js, Express.js, PHP, REST APIs
• Database: MySQL, MongoDB
• Programming: Python, JavaScript, C, C++
• Design: Figma, Canva, Adobe Photoshop, UI/UX Design
• Tools & Cloud: Git, GitHub, VS Code, Postman, Docker, AWS Basics
• Digital Marketing: SEO Optimization, Social Media Marketing, Content Creation, Branding, AI Tools
`.trim();

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sowmiyaa_E_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#050B18]/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl glass-navy-panel text-white flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#07112A]/85 border-b border-[#0066FF]/25">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold font-display text-white">Resume Preview</span>
                <span className="text-xs text-[#FF304F] font-mono">· Sowmiyaa E.</span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl glass-navy-subpanel hover:border-[#0066FF] text-xs font-semibold text-white cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#4DA6FF]" />
                  <span className="hidden sm:inline">Print / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#FF304F] hover:bg-[#0066FF] text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-1.5 rounded-xl text-[#B8CBE8] hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="border-b border-[#0066FF]/20 pb-5">
                <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm font-semibold text-[#FF304F] mt-1">
                  MERN Stack Developer | Web Developer | Digital Marketer
                </p>
                <p className="text-xs text-[#B8CBE8] mt-2 font-mono">
                  {PERSONAL_INFO.email} · {PERSONAL_INFO.phone} · {PERSONAL_INFO.location}
                </p>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF304F] font-mono mb-2">
                  Professional Summary
                </h2>
                <p className="text-sm text-[#D5E4FA] leading-relaxed">
                  {PERSONAL_INFO.aboutText.join(' ')}
                </p>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF304F] font-mono mb-3">
                  Experience &amp; Education
                </h2>
                <div className="space-y-3">
                  {EXPERIENCES.map((item) => (
                    <div key={item.id} className="p-4 rounded-2xl glass-navy-subpanel">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="text-sm font-bold text-white">{item.role}</h4>
                          <p className="text-xs text-[#4DA6FF]">{item.organization}</p>
                        </div>
                        <span className="text-xs font-mono text-[#FF304F]">{item.period}</span>
                      </div>
                      <p className="text-xs text-[#D5E4FA] mt-2 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF304F] font-mono mb-3">
                  Technical Skills
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {SKILL_GROUPS.map((cat, idx) => (
                    <div key={idx} className="p-3 rounded-xl glass-navy-subpanel">
                      <span className="font-bold text-[#FF304F]">{cat.category}: </span>
                      <span className="text-[#D5E4FA]">{cat.skills.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
