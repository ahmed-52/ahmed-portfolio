import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowUpRight, ArrowRight,ExternalLink, Github, Linkedin, Mail, Phone, Download, Sparkles, Code, Database, Cloud, Zap, Brain, Server } from 'lucide-react';
import Terminal from './Terminal';
import Particles from './Particles';
const Portfolio = () => {
  const [infoOpen, setInfoOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeSection, setActiveSection] = useState(0);
  const [textRevealed, setTextRevealed] = useState(false);
  const cursorRef = useRef(null);
  const [activeExperience, setActiveExperience] = useState(0);




  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const sections = document.querySelectorAll('section');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    setTimeout(() => setTextRevealed(true), 100);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const experiences = [
    {
      title: "Research Software Engineer",
      company: "Cornell Lab of Ornithology",
      location: "Ithaca, NY",
      period: "Sep 2025 – Present",
      current: true,
      color: "from-purple-500 to-indigo-500",
      icon: "",
      image: "bird.jpg", // Using the image from your file structure
      highlights: [
        "Leading development integrating drone imagery + ARU acoustic data for ecological research",
        "Designing AI models for species detection and migration pattern analysis",
        "Collaborating with NGOs to build reproducible conservation workflows"
      ],
      tags: ["AI/ML", "Computer Vision", "Conservation Tech", "Python"]
    },
    {
      title: "Software Engineering Intern",
      company: "Simulacrum Inc.",
      location: "New York, NY",
      period: "May 2025 – Aug 2025",
      color: "from-orange-500 to-red-500",
      icon: "",
      image: "simulacrum.png", // Using the image from your file structure
      highlights: [
        "Led team designing core server processing 500k+ requests/month",
        "Built client SDK reducing onboarding time by 40%",
        "Owned full deployment pipeline, cutting release cycles from weekly to daily"
      ],
      tags: ["Time-Series", "SDK", "DevOps", "High Performance"]
    },
    {
      title: "Software Engineering Intern",
      company: "Iconectiv llc",
      location: "Bridgewater, NJ",
      period: "May 2024 – Aug 2024",
      color: "from-blue-500 to-cyan-500",
      icon: "",
      image: "iconectiv.jpg", // Using the image from your file structure
      highlights: [
        "Built Python pipeline processing 14M+ GNS records",
        "Developed Angular frontend cutting report generation to seconds",
        "Automated quarterly refresh improving accuracy by 40%"
      ],
      tags: ["Python", "Angular", "Data Pipeline", "SQL"]
    },
    {
      title: "Software Engineering Lead (Frontend)",
      company: "DaliaHealth",
      location: "Ithaca, NY",
      period: "Aug 2023 – Aug 2024",
      color: "from-green-500 to-teal-500",
      icon: "",
      image: "dalia.png", // Using the image from your file structure
      highlights: [
        "Led React app development serving 1,000+ users",
        "Integrated 100+ REST APIs with 99.9% sync reliability",
        "Increased user retention by 45% through UX iterations"
      ],
      tags: ["React", "SwiftUI", "Healthcare", "UX"]
    },
    {
      title: "VP, Director of Tech",
      company: "Cornell Data & Strategy Club",
      location: "Ithaca, NY",
      period: "Nov 2024 – Present",
      current: true,
      color: "from-pink-500 to-rose-500",
      icon: "",
      image: "cornelldata.png", // Using the image from your file structure
      highlights: [
        "Led 4 engineering teams across ML and data solutions",
        "Trained 30+ new members from the ground up",
        "Generated $1.6M in client value across 8 industries"
      ],
      tags: ["Leadership", "ML", "Consulting", "Strategy"]
    }
  ];

  const projects = [
    {
      id: 1,
      title: "Rimal",
      category: "AI/Cloud",
      year: "2025",
      description: "Enterprise RAG tool with Azure Cognitive Search",
      tech: ["Azure OpenAI", "FastAPI", "React", "Docker"],
      metrics: "Arabic-first AI solutions",
      gradient: "from-amber-400 via-orange-400 to-red-400"
    },
    {
      id: 2,
      title: "AvianAlert",
      category: "ML/Computer Vision",
      year: "2025",
      description: "Multimodal poultry disease detection - Cornell Hackathon Winner",
      tech: ["TensorFlow", "CNN", "Flask"],
      metrics: "92% accuracy, 1st place",
      gradient: "from-violet-400 via-purple-400 to-indigo-400"
    },
    {
      id: 3,
      title: "Joblink",
      category: "Full-Stack",
      year: "2025",
      description: "AI-driven job tracker - Beta University",
      tech: ["React", "PostgreSQL", "LLMs"],
      metrics: "99% parsing precision",
      gradient: "from-cyan-400 via-blue-400 to-indigo-400"
    }
  ];

  const skills = {
    "Development": ["Python", "JavaScript", "TypeScript", "Java", "C", "SQL"],
    "Frontend": ["React", "Angular", "SwiftUI", "HTML/CSS"],
    "Backend": ["Node.js", "Flask", "FastAPI", "PostgreSQL"],
    "AI/ML": ["TensorFlow", "Keras", "LLMs", "Computer Vision"],
    "Cloud": ["AWS", "Azure", "Google Cloud", "Docker"]
  };

  const stats = [
    { value: "500K+", label: "Requests/Month" },
    { value: "14M+", label: "Records Processed" },
    { value: "$1.6M", label: "Client Value" },
    { value: "99.9%", label: "Reliability" }
  ];

  return (
    <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden">
      {/* Custom Cursor */}
      <div 
        ref={cursorRef}
        className="hidden md:block fixed w-6 h-6 border-2 border-black rounded-full pointer-events-none z-[300] transition-transform duration-100 mix-blend-difference"
        style={{ transform: 'translate(-50%, -50%)' }}
      />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="px-6 md:px-12 py-4 flex justify-between items-center">
        <img className='w-1/8' src='logo.svg'/>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6 text-sm">
              {['Works', 'Experience', 'Skills', 'Contact'].map((item, i) => (
                <button
                  key={item}
                  onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                  className={`hover:opacity-60 transition-all ${activeSection === i + 1 ? 'font-bold' : ''}`}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Quick Info Panel */}






      {/* Hero Section */}
{/* Hero Section */}

{/* Hero Section */}
<section className="min-h-screen flex items-center px-6 md:px-12 pt-20 relative overflow-hidden bg-[#dfdfdf]">
  {/* Particles Background */}
  <div className="absolute inset-0 z-0">
    <Particles
      particleCount={1000}
      particleSpread={40}
      speed={0.05}
      particleColors={['#a96e6e', '#ef4444', '#8b5cf6', '#3b82f6', '#332524']}
      moveParticlesOnHover={true}
      particleHoverFactor={0.5}
      alphaParticles={true}
      particleBaseSize={500}
      sizeRandomness={0.8}
      cameraDistance={25}
      disableRotation={false}
      className="opacity-30"
    />
  </div>

  {/* Animated Background Shapes */}
  <div className="absolute inset-0 z-[1] overflow-hidden">
    <div className="absolute w-96 h-96 bg-gradient-to-r from-orange-200 to-pink-200 rounded-full blur-3xl opacity-20 animate-float"
         style={{ top: '10%', left: '70%' }}></div>
    <div className="absolute w-96 h-96 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full blur-3xl opacity-20 animate-float"
         style={{ bottom: '10%', left: '10%', animationDelay: '2s' }}></div>
  </div>

  <div className="w-full max-w-7xl mx-auto relative z-10">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left side - Keep as is */}
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className={`text-[clamp(3rem,8vw,7rem)] lg:text-[clamp(3rem,6vw,5rem)] font-bold leading-[0.9] tracking-tighter transition-all duration-1000 ${
            textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="inline-block hover:skew-x-3 transition-transform">Software</span><br />
            <span className="inline-block hover:skew-x-3 transition-transform">Engineer &</span><br />
            <span className="inline-block hover:skew-x-3 transition-transform bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">AI Builder</span>
          </h1>
          <p className={`text-xl md:text-2xl text-gray-600 max-w-2xl transition-all duration-1000 delay-300 ${
            textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            IS @ Cornell University '27 — Building scalable systems and intelligent solutions
            that drive real impact.
          </p>
        </div>

        <div className={`flex flex-wrap gap-4 text-sm transition-all duration-1000 delay-500 ${
          textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="px-4 py-2 border border-black rounded-full hover:bg-black hover:text-white transition-all cursor-pointer">
            <Sparkles className="inline w-4 h-4 mr-2" />
            Available for opportunities
          </div>
          <div className="px-4 py-2 border border-gray-300 rounded-full hover:border-black transition-all cursor-pointer">
            Based in New York
          </div>
          <div className="px-4 py-2 border border-gray-300 rounded-full hover:border-black transition-all cursor-pointer">
            Full-Stack + AI/ML
          </div>
        </div>
      </div>

      {/* Right side - Interactive Terminal */}
      <div className={`hidden lg:block transition-all duration-1000 delay-700 ${
        textRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
      }`}>
        <Terminal />
      </div>
    </div>

    {/* Scroll Indicator - Adjusted position */}
    {/* <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
      <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
        <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
      </div>
    </div> */}
  </div>
</section>




    <section id="experience" className="px-6 md:px-12 py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-wider text-gray-500 mb-4">EXPERIENCE</h2>
          <p className="text-3xl md:text-4xl font-bold">
            Building the future, <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">one line at a time</span>
          </p>
        </div>

        {/* Interactive Timeline */}
        <div className="relative">
          {/* Progress Bar */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-1 bg-gray-200">
            <div 
              className="absolute top-0 w-full bg-gradient-to-b from-orange-500 to-red-500 animate-pulse" 
              style={{ 
                height: `${(activeExperience + 1) * 20}%`, 
                transition: 'height 0.5s ease' 
              }}
            ></div>
          </div>

          <div className="space-y-12 ml-8 md:ml-20">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => setActiveExperience(index)}
              >
                {/* Timeline Node */}

                {/* Content Card with Image */}
                <div className={`bg-[#faf1de] border border-gray-200 rounded-xl p-6 hover:shadow-2xl transition-all duration-300 ${activeExperience === index ? 'scale-[1.02] border-gray-400' : ''}`}>
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Left content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold">{exp.title}</h3>
                            {exp.current && (
                              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                                Current
                              </span>
                            )}
                          </div>
                          <div className="text-gray-600 flex flex-wrap items-center gap-3 text-sm">
                            <span className="font-medium">{exp.company}</span>
                            <span className="text-gray-400">•</span>
                            <span>{exp.location}</span>
                            <span className="text-gray-400">•</span>
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-2 mb-4">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start text-gray-700 text-sm">
                            <span className={`inline-block w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.color} mr-3 mt-1.5 flex-shrink-0`}></span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map(tag => (
                          <span 
                            key={tag} 
                            className="px-3 py-1 bg-gray-50 text-gray-600 rounded-full text-xs hover:bg-gray-100 transition-colors cursor-default"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Right company image */}
                    <div className="w-full md:w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-white p-2 shadow-sm">
                      <div className="relative w-full h-full">
                        <img 
                          src={exp.image} 
                          alt={`${exp.company} logo`}
                          className="object-contain w-full h-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>



      {/* Selected Works */}
{/* Projects Section - Redesigned */}
<section id="works" className="px-6 md:px-12 py-24 bg-[#b9d6fc]">
  <div className="max-w-7xl mx-auto">
    <div className="mb-12">
      <h2 className="text-sm font-bold tracking-wider text-gray-500 mb-4">SELECTED WORKS</h2>
      <p className="text-3xl md:text-4xl font-bold">
        Projects that <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">make a difference</span>
      </p>
    </div>
    
    <div className="grid gap-6">
      {[
        {
          id: 1,
          title: "JobLink",
          subtitle: "AI Job Tracker Startup",
          description: "Built AI job-tracker with React (TS), Flask, PostgreSQL; auto-parses Gmail to unify job data. Created NLP pipeline with 95+% precision for company, role, status extraction.",
          tech: ["React", "TypeScript", "Flask", "PostgreSQL", "NLP", "OAuth", "spaCy", "LLM"],
          metrics: "40% engagement increase",
          gradient: "from-blue-500 to-indigo-500",
          links: ["Website"],
          award: "Beta University",
          featured: true
        },
        {
          id: 2,
          title: "Poultry Disease Detection",
          subtitle: "1st Place, Cornell Hackathon",
          description: "Built AI that flags infections 3 days pre-onset from 12,000 spectrograms; reached 94% accuracy. Designed 5-layer CNN with 25ms inference on Raspberry Pi 4.",
          tech: ["TensorFlow", "PyTorch", "CNN", "MobileNetV3", "Raspberry Pi", "Edge Computing"],
          metrics: "94% accuracy",
          gradient: "from-green-500 to-teal-500",
          links: ["Code", "Video"],
          award: "🏆 1st Place, Cornell Hackathon",
          featured: true
        },
        {
          id: 3,
          title: "Rimal",
          subtitle: "Enterprise AI Solutions",
          description: "Enterprise data-readiness pipelines and modular AI solutions for Arabic-first organizations. Built RAG tool with Azure Cognitive Search and custom ingestion workflows.",
          tech: ["Azure OpenAI", "FastAPI", "React", "Docker", "Cognitive Search"],
          metrics: "Arabic-first AI",
          gradient: "from-orange-500 to-red-500",
          links: [],
          featured: true
        },
        {
          id: 4,
          title: "TableTalk",
          subtitle: "Review Analysis Platform",
          description: "Co-led team of 7 building full-stack app scraping 1K+ Google Maps reviews. Applied GMM with PCA, built OpenAI sentiment pipeline analyzing 50K+ reviews.",
          tech: ["Flask", "Selenium", "OpenAI", "GMM", "PCA", "SQL", "Sentiment Analysis"],
          metrics: "92% F1 score",
          gradient: "from-purple-500 to-pink-500",
          links: []
        },
        {
          id: 5,
          title: "NextusRTS",
          subtitle: "Freight Route Optimization",
          description: "Real-time forecasting tool that predicts freight slowdowns, optimizes routes, and estimates costs due to local disruptions like accidents and weather.",
          tech: ["Python", "ML", "Route Optimization", "Real-time Data", "Forecasting"],
          metrics: "Real-time predictions",
          gradient: "from-cyan-500 to-blue-500",
          links: ["Demo"]
        },
        {
          id: 6,
          title: "OCaml Trader",
          subtitle: "Functional Trading Simulator",
          description: "Trading simulator with real-time stock data for 500 equities. Custom ML model for price forecasting, supporting 500+ trades and 12 portfolio metrics.",
          tech: ["OCaml", "Lwt", "Async IO", "Financial APIs", "ML", "Functional Programming"],
          metrics: "500+ equities tracked",
          gradient: "from-yellow-500 to-orange-500",
          links: ["Code"]
        },
        {
          id: 7,
          title: "Real Estate Agent Ranking",
          subtitle: "Data Analytics for $650M+ Firm",
          description: "Built supervised model to rank high-potential agents for 175+ agent firm. Engineered MLS-based features for multi-factor scoring.",
          tech: ["Python", "Machine Learning", "Data Analytics", "Feature Engineering", "SQL"],
          metrics: "$3M-$5M agent targeting",
          gradient: "from-rose-500 to-red-500",
          links: ["Analysis"]
        }
      ].map((project, index) => (
        <div
          key={project.id}
          className={`group relative bg-white rounded-xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer ${
            project.featured ? 'md:col-span-1' : ''
          }`}
          onClick={() => setSelectedProject(project)}
        >
          {/* Award Badge */}
          {project.award && (
            <div className="absolute -top-3 -right-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              {project.award}
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-6">
            {/* Left side - Content */}
            <div className="flex-1">
              <div className="mb-3">
                <h3 className="text-xl font-bold mb-1 group-hover:text-orange-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500">{project.subtitle}</p>
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.slice(0, 5).map(tech => (
                  <span key={tech} className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-600">
                    {tech}
                  </span>
                ))}
                {project.tech.length > 5 && (
                  <span className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-600">
                    +{project.tech.length - 5} more
                  </span>
                )}
              </div>

              {/* Bottom row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {project.links.map(link => (
                    <button
                      key={link}
                      className="text-xs font-medium text-gray-500 hover:text-orange-600 transition-colors flex items-center gap-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle link click
                      }}
                    >
                      {link === 'Code' && <Code className="w-3 h-3" />}
                      {link === 'Video' && <ExternalLink className="w-3 h-3" />}
                      {link === 'Website' && <ExternalLink className="w-3 h-3" />}
                      {link === 'Demo' && <ExternalLink className="w-3 h-3" />}
                      {link === 'Analysis' && <Database className="w-3 h-3" />}
                      {link}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-medium text-orange-600">
                  {project.metrics}
                </span>
              </div>
            </div>

            {/* Right side - Visual */}
            <div className="hidden md:block w-32 h-32 flex-shrink-0">
              <div className={`w-full h-full rounded-lg bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}>
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-3xl font-bold text-white/50">{index + 1}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* View All Projects Link */}
    <div className="mt-12 text-center">
<a 
  href="https://github.com/ahmed-52" 
  target="_blank" 
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-full hover:border-black hover:bg-black hover:text-white transition-all"
>
  <Github className="w-4 h-4" />
  View More on GitHub
</a>

    </div>
  </div>
</section>


{/* Experience Section - Redesigned */}

      {/* Interactive Skills Grid */}
   {/* CAPABILITIES on Contact-style Background (legible) */}
<section id="skills" className="relative px-6 md:px-12 py-24 bg-black">
  {/* Contact-style animated gradient background */}
  <div className="absolute inset-0">
    <div className="" />
  </div>

  <div className="max-w-7xl mx-auto relative z-10">
    <h2 className="text-sm font-bold tracking-wider text-gray-400 mb-10">CAPABILITIES</h2>

    {/* Dark, high-contrast grid */}
    <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
      {Object.entries(skills).map(([category, items]) => (
        <div
          key={category}
          className="group rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-5 hover:bg-white/[0.04] transition"
        >
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-white">
            {category === 'Cloud' && <Cloud className="w-4 h-4 text-white/70" />}
            {category === 'AI/ML' && <Brain className="w-4 h-4 text-white/70" />}
            {category === 'Backend' && <Server className="w-4 h-4 text-white/70" />}
            {category === 'Frontend' && <Code className="w-4 h-4 text-white/70" />}
            {category === 'Development' && <Zap className="w-4 h-4 text-white/70" />}
            <span className="truncate">{category}</span>
          </h3>

          <div className="space-y-2">
            {items.map((item) => (
              <button
                key={item}
                type="button"
                className="w-full text-left text-sm text-gray-300 hover:text-white transition-colors flex items-center justify-between px-2 py-1 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
                onMouseEnter={() => setHoveredSkill(item)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <span className="truncate">{item}</span>
                <span
                  className={`ml-3 inline-flex h-1.5 w-1.5 rounded-full transition-opacity ${
                    hoveredSkill === item ? 'opacity-100 bg-orange-400' : 'opacity-0 bg-orange-400'
                  }`}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Contact with Gradient (unchanged design, kept legible) */}
<section id="contact" className="relative px-6 md:px-12 py-24 bg-black text-white overflow-hidden">
  {/* Animated Gradient Background */}
  <div className="absolute inset-0">
    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
    <div className="absolute w-96 h-96 bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-full blur-3xl animate-float"
         style={{ top: '-20%', right: '10%' }}></div>
    <div className="absolute w-96 h-96 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl animate-float"
         style={{ bottom: '-20%', left: '10%', animationDelay: '3s' }}></div>
  </div>

  <div className="max-w-7xl mx-auto relative z-10">
    <div className="grid md:grid-cols-2 gap-12">
      <div>
        <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold leading-tight mb-8">
          Let's work<br />
          <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
            together
          </span>
        </h2>
        <p className="text-gray-400 text-lg">
          I'm always interested in discussing new opportunities,
          challenging projects, and innovative ideas.
        </p>

        {/* Download Resume Button */}
        <a
          href="/ahmedabdulla.pdf"
          download
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 border border-white rounded-full hover:bg-white hover:text-black transition-all group focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white focus-visible:ring-offset-black"
        >
          <Download className="w-4 h-4 group-hover:animate-bounce" />
          Download Resume
        </a>
      </div>

      <div className="md:text-right space-y-6">
        <div className="space-y-2">
          <div className="text-gray-400 text-sm">Email</div>
          <a href="mailto:aaa384@cornell.edu" className="text-xl hover:text-orange-400 transition-colors flex md:justify-end items-center gap-2">
            <Mail className="w-5 h-5" />
            aaa384@cornell.edu
          </a>
        </div>
        <div className="space-y-2">
          <div className="text-gray-400 text-sm">Phone</div>
          <a href="tel:929-312-9571" className="text-xl hover:text-orange-400 transition-colors flex md:justify-end items-center gap-2">
            <Phone className="w-5 h-5" />
            929-312-9571
          </a>
        </div>
        <div className="flex md:justify-end gap-6 mt-8">
          <a href="https://linkedin.com/in/ahmed-abdulla-1aa908253" target="_blank" rel="noopener noreferrer" className="p-3 border border-gray-600 rounded-full hover:border-white hover:scale-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="https://github.com/ahmed-52" target="_blank" rel="noopener noreferrer" className="p-3 border border-gray-600 rounded-full hover:border-white hover:scale-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="px-6 md:px-12 py-6 bg-black text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div>© 2025 Ahmed Abdulla</div>
          <div className="text-gray-400 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            Available for work
          </div>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200] flex items-center justify-center p-6 animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full p-8 animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-3xl font-bold">{selectedProject.title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:rotate-90 transition-transform duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className={`h-1 w-20 bg-gradient-to-r ${selectedProject.gradient} mb-6`}></div>
            <p className="text-gray-600 mb-6">{selectedProject.description}</p>
            <div className="space-y-4">
              <div>
                <div className="text-sm font-bold text-gray-500 mb-2">TECHNOLOGIES</div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-500 mb-2">IMPACT</div>
                <p className="text-lg">{selectedProject.metrics}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-fadeInUp {
          opacity: 0;
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;