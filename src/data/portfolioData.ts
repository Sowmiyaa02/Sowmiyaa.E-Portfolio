export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  desc: string;
  thumbnail: string;
  link?: string;
  tech: string[];
  role: string;
  highlight: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
  icon: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  badge: string;
  desc: string;
  achievements: string[];
}

export const PERSONAL_INFO = {
  name: "Sowmiyaa E.",
  role: "Aspiring Full Stack Developer",
  title: "Aspiring Full Stack Developer | Digital Solutions & Creative Technology",
  headline: "Hi, I'm Sowmiyaa E.",
  intro: "I build modern, responsive websites and meaningful digital experiences by combining full-stack development, creative UI/UX design, and innovative technology.",
  aboutText: [
    "I'm Sowmiyaa E., a Computer Science Engineering graduate and Co-Founder of SoRa Innovative Solution. I have hands-on experience in web development, digital marketing, UI/UX design, branding, and digital solutions.",
    "I enjoy transforming creative ideas into functional websites and engaging digital experiences. I'm continuously learning modern technologies and improving my development skills to build meaningful solutions for businesses and users."
  ],
  availability: "Open to Opportunities",
  email: "esowmiyaa@gmail.com",
  phone: "+91 9500282415",
  location: "Tamil Nadu, India",
  socials: {
    github: {
      name: "GitHub",
      url: "https://github.com/Sowmiyaa02",
      handle: "Sowmiyaa02"
    },
    linkedin: {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/sowmiyaa-e",
      handle: "sowmiyaa-e"
    },
    instagram: {
      name: "Instagram",
      url: "https://instagram.com/sowmiyaa__mithra",
      handle: "@sowmiyaa__mithra"
    }
  },
  highlights: [
    { label: "Computer Science Engineering Graduate", detail: "M.A.M. College of Engineering" },
    { label: "Co-Founder – SoRa Innovative Solution", detail: "Web development & digital agency" },
    { label: "Web Development Experience", detail: "Modern client platforms & responsive apps" },
    { label: "Digital Marketing & Branding", detail: "Campaigns, SEO, and visual identity" },
    { label: "Continuous Learning & Innovation", detail: "Modern full-stack tech & AI integrations" }
  ],
  stats: [
    { value: "8+", label: "Delivered Web Projects", sub: "Live Client Platforms" },
    { value: "Co-Founder", label: "SoRa Innovative Solution", sub: "Digital Agency" },
    { value: "B.E. CSE", label: "Engineering Graduate", sub: "M.A.M. College" },
    { value: "6+", label: "Core Specializations", sub: "Full Stack & Creative" }
  ]
};

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Website Development",
    description: "Designing and developing responsive, high-performance business websites that convert visitors into loyal clients.",
    deliverables: ["Custom Business Websites", "Responsive Layouts", "SEO Optimized Structure", "Fast Loading Speeds"],
    icon: "Globe"
  },
  {
    id: "frontend-dev",
    title: "Front-End Development",
    description: "Building intuitive, dynamic user interfaces using modern React.js, Tailwind CSS, clean semantic HTML, and JavaScript.",
    deliverables: ["Interactive Single Page Apps", "Component Architecture", "Smooth Animations", "Cross-Browser Compatibility"],
    icon: "Layout"
  },
  {
    id: "fullstack-dev",
    title: "Full Stack Development",
    description: "Connecting responsive client-side experiences with structured backend APIs, server logic, and persistent databases.",
    deliverables: ["RESTful API Integration", "Node.js & Express Backends", "Database Modeling", "Form Handlers & Auth"],
    icon: "Layers"
  },
  {
    id: "uiux-design",
    title: "UI/UX Design",
    description: "Creating wireframes, interactive Figma prototypes, and user flows that elevate brand perception and user satisfaction.",
    deliverables: ["Figma Wireframing & Prototypes", "Design Systems & Styleguides", "User Journey Mapping", "Usability Heuristics"],
    icon: "Palette"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "Strategizing targeted digital outreach, audience engagement campaigns, and lead generation approaches.",
    deliverables: ["Targeted Campaigns", "Audience Growth Tactics", "Conversion Funnels", "Performance Analytics"],
    icon: "TrendingUp"
  },
  {
    id: "content-creation",
    title: "Content Creation",
    description: "Producing engaging copywriting, marketing creatives, and digital collateral tailored to resonate with online audiences.",
    deliverables: ["Engaging Web Copywriting", "Social Media Content", "Storytelling & Messaging", "Visual Collateral"],
    icon: "FileText"
  },
  {
    id: "graphic-designing",
    title: "Graphic Designing",
    description: "Crafting visual identities, marketing banners, promotional graphics, and brand packaging with Photoshop and Canva.",
    deliverables: ["Marketing Banners & Posters", "Brand Visual Assets", "Vector Illustrations", "Brochures & Flyers"],
    icon: "Sparkles"
  },
  {
    id: "social-media-branding",
    title: "Social Media Branding",
    description: "Developing consistent brand identities across social channels to build credibility and professional trust.",
    deliverables: ["Brand Identity Systems", "Profile Aesthetics", "Post & Story Templates", "Engagement Guidelines"],
    icon: "Share2"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "skyfly-intl",
    title: "Skyfly International Pvt. Ltd. – Company Website",
    subtitle: "Global Visa & Immigration Corporate Portal",
    category: "Web Development",
    role: "Lead Developer & UI Designer",
    desc: "Visa and immigration website focused on Study Visa, Work Visa, Tourist Visa, and other international visa services.",
    highlight: "Comprehensive visa pathways, document requirements, and consultation booking.",
    thumbnail: "/assets/project-skyfly.jpg",
    link: "https://www.skyflyintl.com/",
    tech: ["Web Development", "UI/UX Design", "Responsive Design", "Visa Website Design", "JavaScript", "Git/GitHub"]
  },
  {
    id: "vy-enterprises",
    title: "VY Enterprises – Business Website",
    subtitle: "Eco-Friendly Disposables B2B Portal",
    category: "Business Website",
    role: "Web Developer & UI Designer",
    desc: "Business website for eco-friendly disposable products, including plates, cups, and other related products.",
    highlight: "Wholesale product catalog showcase and direct commercial quotation pipeline.",
    thumbnail: "/assets/project-vy.jpg",
    link: "https://www.vyenterprises.in",
    tech: ["Web Development", "UI Design", "Responsive Design", "Product Presentation", "Business Website Design"]
  },
  {
    id: "sora-innovative",
    title: "SoRa Innovative Solution – Business Website",
    subtitle: "Digital Solutions & Agency Flagship",
    category: "Business Website",
    role: "Co-Founder & Lead Engineer",
    desc: "A business website for providing website development and digital solutions for different clients.",
    highlight: "Agency capabilities showcase, client portfolios, and digital service packages.",
    thumbnail: "/assets/project-sora.jpg",
    link: "https://sora-innovative-solution.lovable.app",
    tech: ["Web Development", "UI/UX Design", "Responsive Design", "Client Solutions", "Digital Solutions", "Business Website Design"]
  },
  {
    id: "blush-theory",
    title: "Blush Theory Art – Couple Painting & Digital Gift Website",
    subtitle: "Custom Couple Art & Interactive Gifting",
    category: "Creative & Interactive",
    role: "Creative Web Developer",
    desc: "A personalized art and gifting website focused on couple paintings and customized digital experiences, including photos, videos, love messages, wishes, and interactive games.",
    highlight: "Personalized couple storytelling, multimedia reveals, and interactive celebration mini-games.",
    thumbnail: "/assets/project-blush.jpg",
    link: "https://blush-theory-art-studio.lovable.app",
    tech: ["Creative Web Design", "UI/UX Design", "Animation", "Interactive Design", "Personalized Digital Experience", "Digital Gifting"]
  },
  {
    id: "skyfly-india",
    title: "Skyfly India – Visa & Immigration Website",
    subtitle: "Overseas Migration & Relocation Hub",
    category: "Web Development",
    role: "Front-End Developer",
    desc: "A website focused on visa and immigration services and international opportunities.",
    highlight: "Streamlined migration prerequisites and mobile-first visa pathway exploration.",
    thumbnail: "/assets/project-skyflyindia.jpg",
    link: "https://india-skyfly-lovable.app",
    tech: ["Web Development", "UI/UX Design", "Responsive Design", "Immigration Website Design", "User-Friendly Interface"]
  },
  {
    id: "client-portfolio",
    title: "Client Portfolio Website",
    subtitle: "Interactive Personal Brand Showcase",
    category: "Portfolio Development",
    role: "Portfolio Architect",
    desc: "A personalized portfolio website created for a client to showcase their profile, work, projects, and professional information with an interactive and animated design.",
    highlight: "Interactive personal brand showcase with fluid animations and project galleries.",
    thumbnail: "/assets/project-portfolio.jpg",
    link: "https://rathi-portfolio.lovable.app",
    tech: ["Portfolio Development", "UI/UX Design", "Responsive Design", "Web Animation", "Interactive Design", "Personal Branding"]
  },
  {
    id: "car-navigation",
    title: "Car Navigation Platform",
    subtitle: "Location-Based Route Guidance Interface",
    category: "UI/UX & Web App",
    role: "UI/UX & Web Developer",
    desc: "A web-based platform designed to provide car navigation and location-based guidance.",
    highlight: "Distraction-free high-visibility dashboard UI and turn-by-turn guidance layout.",
    thumbnail: "/assets/project-car.jpg",
    tech: ["Navigation UI", "Map Integration", "Responsive Design", "UI/UX Design", "Location-Based Interface"]
  },
  {
    id: "institute-advertisement",
    title: "Institute Advertisement Website",
    subtitle: "Academic Admissions & Campus Portal",
    category: "Web Design & Promo",
    role: "Front-End Developer",
    desc: "A promotional website designed to showcase an educational institute, its courses, facilities, and other important information.",
    highlight: "Academic course directory, campus infrastructure highlights, and student admission pipeline.",
    thumbnail: "/assets/project-institute.jpg",
    tech: ["Web Design", "UI/UX Design", "Responsive Design", "Educational Website Design", "Promotional Design"]
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    icon: "Layout",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Bootstrap"]
  },
  {
    category: "Backend",
    icon: "Server",
    skills: ["Node.js", "Express.js", "PHP", "REST APIs"]
  },
  {
    category: "Database",
    icon: "Database",
    skills: ["MySQL", "MongoDB"]
  },
  {
    category: "Programming",
    icon: "Terminal",
    skills: ["Python", "JavaScript", "C", "C++"]
  },
  {
    category: "Design",
    icon: "Palette",
    skills: ["Figma", "Canva", "Photoshop", "UI/UX Design", "Wireframing", "Prototyping"]
  },
  {
    category: "Tools & Cloud",
    icon: "Wrench",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Docker", "AWS Basics"]
  },
  {
    category: "Marketing & Digital",
    icon: "TrendingUp",
    skills: ["Digital Marketing", "SEO Optimization", "Social Media Marketing", "Content Creation", "Branding", "AI Tools"]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sora",
    role: "Co-Founder",
    organization: "SoRa Innovative Solution",
    period: "Present",
    badge: "Leadership & Agency",
    desc: "Co-founded a digital solutions and web engineering agency delivering custom websites, UI/UX designs, branding systems, and growth strategies for business clients.",
    achievements: [
      "Led end-to-end design and front-end development for multiple commercial client websites",
      "Established brand identity guidelines and digital marketing campaigns for business clients",
      "Managed client consultations, translating business requirements into high-performance web solutions"
    ]
  },
  {
    id: "training",
    role: "Full-Stack Development Specialization",
    organization: "Six-Month Front-End and Back-End Development Training",
    period: "6-Month Training",
    badge: "Full-Stack Specialization",
    desc: "Completed rigorous practical training in modern front-end and back-end web development, working through comprehensive software engineering modules.",
    achievements: [
      "Engineered single-page applications using modern React, component architecture, and responsive styling",
      "Implemented server-side logic and RESTful API endpoints using Node.js, Express, and PHP",
      "Designed relational schemas in MySQL and document collections in MongoDB"
    ]
  },
  {
    id: "novitech",
    role: "AI/ML Internship",
    organization: "Novitech",
    period: "Internship",
    badge: "Emerging Tech",
    desc: "Hands-on internship exploring machine learning models, data preprocessing pipelines, and practical artificial intelligence concepts in real-world scenarios.",
    achievements: [
      "Studied supervised and unsupervised machine learning models and dataset preparation",
      "Experimented with modern AI tools, Python libraries, and algorithmic workflows",
      "Integrated AI capabilities and intelligent automation concepts into web contexts"
    ]
  },
  {
    id: "codebind",
    role: "Web Development Internship",
    organization: "CodeBind",
    period: "Internship",
    badge: "Web Engineering",
    desc: "Focused on core web technologies, front-end architecture, responsive layout principles, and standards-compliant web programming.",
    achievements: [
      "Constructed modular, mobile-responsive page layouts with semantic HTML5, CSS3, and JavaScript",
      "Performed cross-browser testing and optimized asset loading for responsive viewports",
      "Collaborated on client-facing website modules following standard Git version control workflows"
    ]
  },
  {
    id: "mindit",
    role: "Web Development Internship",
    organization: "MindIT",
    period: "Internship",
    badge: "Industry Exposure",
    desc: "Gained practical industry experience in UI prototyping, client website maintenance, and front-end user experience improvements.",
    achievements: [
      "Assisted senior engineers in debugging and implementing responsive UI components",
      "Enhanced user experience through clean navigation hierarchies and accessible typography",
      "Gained deep understanding of client requirements and website deployment cycles"
    ]
  },
  {
    id: "college",
    role: "Computer Science Engineering",
    organization: "M.A.M. College of Engineering",
    period: "Undergraduate Degree",
    badge: "Academic Degree",
    desc: "Graduated in Computer Science Engineering, building a rigorous foundation in algorithms, computing, software engineering, and database management.",
    achievements: [
      "Coursework: Data Structures, Algorithms, DBMS, Operating Systems, Web Technologies",
      "Active participant in technical symposiums, coding challenges, and creative project exhibitions",
      "Developed end-to-end academic software capstone projects integrating full-stack architecture"
    ]
  }
];
