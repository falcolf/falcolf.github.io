import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownTrayIcon,
  BriefcaseIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const PROJECTS = [
    {
      id: "agent-analytics",
      title: "Agent Analytics Platform",
      shortDesc: "Multi-agent AI system that transforms hours of manual data analysis into 15-second insights for enterprise users across thousands of concurrent queries.",
      longDesc: "A production-grade agentic architecture featuring specialized sub-agents for intent parsing, multi-source data routing, and insight generation. The system uses a supervisor orchestrator with structured message-passing and shared memory context to handle complex analytical workflows. Includes a hybrid retrieval layer that intelligently routes natural language queries across fragmented data sources, intelligent model routing for cost optimization, and comprehensive PII masking with production monitoring.",
      impact: [
        "Reduced stakeholder time-to-insight from hours to 15 seconds across thousands of enterprise users.",
        "Achieved 89% output compliance on a 1000-query golden test set with continuous monitoring and automated alerting.",
        "Reduced inference costs per query through caching layers and intelligent model routing while maintaining output quality."
      ],
      tags: ["Multi-Agent AI", "RAG", "LLM Orchestration", "Claude API", "Production ML"]
    },
    {
      id: "persona-recommender",
      title: "Persona Recommender Engine",
      shortDesc: "ML clustering pipeline that segmented 500K+ devices into behavioral personas, driving 12% improvement in upgrade campaign precision via data-driven personalization.",
      longDesc: "K-Means clustering system applied to engineered device telemetry features (CPU utilization, memory patterns, workload fingerprints, hardware config). Features LLM-enhanced persona interpretability, transforming raw clusters into natural language business insights. Includes a production retraining pipeline with monthly cadence, centroid stability validation, and automated drift detection (10% threshold) for capturing emerging user behaviors.",
      impact: [
        "Increased upgrade recommendation precision by 12% (A/B tested) by mapping hardware bottleneck profiles to specific SKU recommendations.",
        "Built production retraining pipeline detecting 10%+ cluster distribution shifts, enabling rapid response to seasonal trends.",
        "Created interactive dashboards visualizing persona composition, user migrations, and behavior shifts over time."
      ],
      tags: ["K-Means Clustering", "ML Systems", "LLM Integration", "Recommendation Engine"]
    },
    {
      id: "logistics-optimizer",
      title: "Supply Chain Optimizer",
      shortDesc: "Mixed-Integer Linear Programming solver that slashed international shipping costs by 10-15% while optimizing across 160,000+ multi-modal carrier lane combinations.",
      longDesc: "MILP model optimization tool to balance cost, lead times, and service levels. Features a sophisticated multi-modal network pipeline in Pandas handling heterogeneous carrier bids (ocean, rail, drayage) with rate standardization. Includes Pareto frontier and sensitivity analysis enabling executives to quantify exact cost-per-day tradeoffs for faster transit times.",
      impact: [
        "Achieved 10-15% cost reduction against manual carrier selection baseline across international shipping lanes.",
        "Optimized across 160,000+ candidate shipping combinations with unified coefficient matrices across 666 origin-destination pairs.",
        "Delivered executive-grade Pareto frontier analysis quantifying precise cost-time tradeoffs for strategic decision-making."
      ],
      tags: ["Operations Research", "Supply Chain", "Mathematical Modeling", "Decision Science"]
    },
    // {
    //   id: "bug-prevention-ai",
    //   title: "Bug Prevention Suite",
    //   shortDesc: "NLP-powered defect detection system that cut bug resolution time by 75% (12 weeks → 3 weeks) while preventing production escalations through early risk flagging.",
    //   longDesc: "AI-driven software quality platform combining hybrid NLP features (TF-IDF embeddings of bug descriptions + metadata) with escalation risk prediction. Surfaces relevant historical bugs and resolution paths for new issues, enabling engineers to avoid redundant investigation. Defect detector flags high-risk tickets based on description patterns, comment sentiment, affected user count, and metadata signals for early routing to specialized teams.",
    //   impact: [
    //     "Reduced mean bug resolution time by 75% (12 weeks to 3 weeks) through intelligent historical bug matching.",
    //     "Achieved 80% retrieval precision on bug similarity detection using hybrid feature engineering.",
    //     "Prevented catastrophic production failures by flagging escalation-prone tickets for early specialized routing."
    //   ],
    //   tags: ["NLP", "Text Classification", "ML Systems", "TF-IDF Embeddings", "Sentiment Analysis", "Production Quality"]
    // }
];

const EXPERIENCE = [
  {
    id: "tcs",
    company: "Tata Consultancy Services",
    period: "Jul 2019 - Jan 2022",
    duration: "2.5 yrs",
    current: false,
    roles: [
      {
        title: "System Engineer",
      },
    ],
  },
  {
    id: "tiger-analytics",
    company: "Tiger Analytics",
    period: "Jan 2022 - Nov 2026",
    duration: "4 yrs 11 mos",
    current: false,
    roles: [
      {
        title: "Senior AI ML Engineer",
        subtitle: "Senior Data Scientist",
      },
      {
        title: "Data Scientist",
      },
      {
        title: "Senior Analyst",
      },
    ],
  },
  {
    id: "accenture",
    company: "Accenture",
    period: "Nov 2026 - Present",
    duration: "Current",
    current: true,
    roles: [
      {
        title: "AI LLM Technology Architecture Assoc Mgr",
      },
    ],
  },
];

export default function App() {
  // const roles = ["Data Scientist", "GenAI Enthusiast", "Pythoneer"];
  const roles = ["Data Science", "NLP", "Python", "Machine Learning", "GenAI", "AgenticAI"];
  const [index, setIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [expandedExp, setExpandedExp] = useState(null);

  useEffect(() => {
    document.title = "Parth Agarwal";
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Handle body scroll locking
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  // Handle ESC key press to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white font-sans">
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-black/50 backdrop-blur-md z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide">Parth Agarwal</h1>
          <nav className="flex gap-6 text-sm font-medium">
            <a href="#projects" className="hover:text-blue-400">
              Projects
            </a>
            <a href="#experience" className="hover:text-blue-400">
              Experience
            </a>
            <a href="#contact" className="hover:text-blue-400">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto px-6 pt-28 lg:pt-36 gap-12">
        {/* Left */}
        <motion.div
          className="flex-1 space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            I turn <span className="text-blue-400">data</span> into measurable{" "}
            <span className="text-green-400">insights and business wins</span>.
          </h2>
          <p className="text-gray-300 text-lg">
            {/* 7 years in Data Science | Proven expertise in{" "} */}
            Proven expertise in{" "}
            <span className="font-semibold text-white">{roles[index]}</span>
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <a
              href="https://drive.google.com/file/d/1N27qeu2MNN6aL2IqvemuEBx6QGnGi5Wg/view?usp=share_link"
              target="_blank"
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition"
            >
              <ArrowDownTrayIcon className="h-5 w-5" />
              Resume
            </a>
            <a
              href="#projects"
              className="flex items-center gap-2 border border-gray-500 hover:border-blue-400 px-6 py-3 rounded-xl font-semibold transition"
            >
              <BriefcaseIcon className="h-5 w-5" />
              Projects
            </a>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="text-center">
              <p className="text-2xl font-bold">7+</p>
              <p className="text-gray-400 text-sm">Years of Experience</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">10+</p>
              <p className="text-gray-400 text-sm">Industry Projects</p>
            </div>
            {/* <div className="text-center">
              <p className="text-2xl font-bold">3</p>
              <p className="text-gray-400 text-sm">Industries</p>
            </div> */}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-green-400 rounded-full animate-pulse blur-2xl opacity-30"></div>
            <img
              src="/img/profile_pic.jpg"
              alt="Parth Agarwal"
              className="relative w-full h-full rounded-full object-cover object-[50%_25%] border-4 border-blue-400 shadow-2xl"
            />
          </div>
        </motion.div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="max-w-6xl mx-auto px-6 py-24">
        <h3 className="text-3xl font-bold mb-14 text-center">Career Timeline</h3>

        <div className="relative">
          {/* Horizontal gradient line (desktop) */}
          <div className="hidden md:block absolute top-[11px] left-[16.666%] right-[16.666%] h-[2px] bg-gradient-to-r from-blue-500/60 via-blue-400/60 to-green-400/90" />
          {/* Vertical gradient line (mobile) */}
          <div className="md:hidden absolute top-3 bottom-3 left-[11px] w-[2px] bg-gradient-to-b from-blue-500/60 via-blue-400/60 to-green-400/90" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 items-start">
            {EXPERIENCE.map((item, idx) => {
              const hasPromotions = item.roles.length > 1;
              const isExpanded = expandedExp === item.id;
              const currentRole = item.roles[0];
              const previousRoles = item.roles.slice(1);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  onMouseEnter={() => hasPromotions && setExpandedExp(item.id)}
                  onMouseLeave={() => hasPromotions && setExpandedExp(null)}
                  className="group relative pl-10 md:pl-0 md:pt-10 text-left md:text-center"
                >
                  {/* Timeline marker dot */}
                  <div className="absolute top-0.5 left-0 md:top-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-6 h-6">
                    {item.current && (
                      <span className="absolute w-6 h-6 rounded-full bg-green-400/40 animate-ping" />
                    )}
                    <span
                      className={`relative w-3.5 h-3.5 rounded-full border-[3px] border-gray-900 ring-2 transition-transform duration-300 group-hover:scale-125 ${
                        item.current
                          ? "bg-green-400 ring-green-400/50"
                          : "bg-blue-500 ring-blue-500/30 group-hover:ring-blue-400/70"
                      }`}
                    />
                  </div>

                  {/* Period + duration */}
                  <p className="text-xs font-medium tracking-wide text-gray-400">
                    {item.period}
                    <span className="mx-1.5 text-gray-600">·</span>
                    <span className={item.current ? "text-green-400" : "text-gray-400"}>
                      {item.duration}
                    </span>
                  </p>

                  {/* Primary role */}
                  <h4 className="text-lg font-semibold text-white mt-1.5 leading-snug transition-colors duration-200 group-hover:text-blue-50">
                    {currentRole.title}
                    {currentRole.subtitle && (
                      <span className="block text-xs font-normal text-gray-400 mt-0.5">
                        ({currentRole.subtitle})
                      </span>
                    )}
                  </h4>

                  {/* Company */}
                  <p
                    className={`text-sm font-medium mt-1 ${
                      item.current ? "text-green-400" : "text-blue-400"
                    }`}
                  >
                    {item.company}
                  </p>

                  {/* Promotions hover/tap reveal */}
                  {hasPromotions && (
                    <div className="mt-3 flex flex-col items-start md:items-center">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedExp(isExpanded ? null : item.id)
                        }
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-gray-400 hover:text-blue-300 border-b border-dashed border-gray-600 hover:border-blue-400 pb-0.5 transition-colors cursor-pointer"
                      >
                        <span>
                          Promoted {previousRoles.length}x
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className={`h-3 w-3 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-blue-400" : ""
                          }`}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <div className="pt-2.5 flex flex-col items-start md:items-center gap-1 text-xs text-gray-400">
                              <span className="text-[10px] uppercase tracking-wider text-gray-500">
                                Earlier roles
                              </span>
                              <div className="flex items-center gap-1.5 flex-wrap md:justify-center">
                                {previousRoles
                                  .slice()
                                  .reverse()
                                  .map((role, rIdx) => (
                                    <span
                                      key={role.title}
                                      className="inline-flex items-center gap-1.5"
                                    >
                                      {rIdx > 0 && (
                                        <span className="text-blue-400/70">→</span>
                                      )}
                                      <span className="text-gray-300 font-medium">
                                        {role.title}
                                      </span>
                                    </span>
                                  ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-3xl font-bold mb-8 text-center">
          Featured Projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-2 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xl font-semibold text-green-400 mb-2">
                  {project.title}
                </h4>
                <p className="text-gray-400 text-sm mb-4">
                  {project.shortDesc}
                </p>
              </div>
              <div className="mt-4">
                <div className="flex flex-wrap gap-2 text-xs mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-gray-700 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition flex items-center gap-1 cursor-pointer"
                >
                  See details <span className="text-xs">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="max-w-6xl mx-auto px-6 py-24">
        <h3 className="text-3xl font-bold mb-8 text-center">Publications</h3>
        <div className="flex flex-col md:flex-row items-center justify-center p-6 bg-gray-800 rounded-lg shadow-lg">
          <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
            <AcademicCapIcon className="h-16 w-16 text-blue-400" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-xl font-semibold text-green-400">
              "Encrypted Transfer of Confidential Information Using
              Steganography and Identity Verification Using Face Data"
            </h4>
            <p className="text-gray-400 text-sm italic mt-1">
              Artificial Intelligence and Evolutionary Computations in
              Engineering Systems, Vol. 1056, pp. 155–166 (2020)
            </p>
            <p className="text-gray-300 text-sm mt-2">
              <span className="font-semibold">Abstract:</span> Information
              security has become a significant part of data communication. In
              order to address this crucial point in data communication to
              secure the confidential data, steganography and cryptography can
              be combined to give better results. Steganography is a practice to
              hide any confidential or sensitive information into another
              information that plays as the cover for the information, adding a
              layer of security on top of science of secret writing, known as
              cryptography. In this paper, we discuss an improved LSB
              steganography technique to optimize the algorithm hiding the bits
              in different channels selected dynamically using key. We further
              propose a platform leveraging cryptographic algorithms and
              verification using face data in pipeline to help keep data more
              secure.
            </p>
            <a
              href="https://link.springer.com/chapter/10.1007/978-981-15-0199-9_14"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-blue-300 hover:underline"
            >
              View Publication →
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}

      <section id="contact" className="max-w-6xl mx-auto px-6 py-24">
        <h3 className="text-3xl font-bold mb-12 text-center">Get in Touch</h3>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
          {/* Email */}
          <a
            href="mailto:ag.parth11@gmail.com"
            className="flex flex-col items-center text-gray-400 hover:text-blue-400 transition transform hover:-translate-y-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 mb-2"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm16 4.74l-8 5.34-8-5.34V6h16v2.74zM4 18h16V8.74l-8 5.34-8-5.34V18z" />
            </svg>
            <span className="font-semibold">Email</span>
          </a>
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/parth-11/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-gray-400 hover:text-blue-400 transition transform hover:-translate-y-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 mb-2"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.765s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.765-1.75 1.765zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span className="font-semibold">LinkedIn</span>
          </a>
          {/* GitHub */}
          <a
            href="https://github.com/falcolf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-gray-400 hover:text-blue-400 transition transform hover:-translate-y-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 mb-2"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.809 1.305 3.49.997.107-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.312.465-2.383 1.235-3.221-.124-.3-.538-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.97-.399 2.98-.399s2.023.133 2.98.399c2.293-1.552 3.3-1.23 3.3-1.23.655 1.653.241 2.876.118 3.176.77.838 1.233 1.909 1.233 3.221 0 4.609-2.802 5.621-5.476 5.92-.42.365-.823 1.102-.823 2.222v3.293c0 .319.192.602.8.577 4.769-1.587 8.2-6.085 8.2-11.387 0-6.627-5.373-12-12-12z" />
            </svg>
            <span className="font-semibold">GitHub</span>
          </a>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-xl bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
            >
              {/* Decorative gradient top border */}
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-green-400" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors duration-200 z-20 cursor-pointer"
                aria-label="Close modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {/* Content area */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-2xl md:text-3xl font-bold text-white pr-8">
                    {selectedProject.title}
                  </h4>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="bg-gray-800 text-blue-400 border border-blue-900/50 px-2.5 py-1 rounded-full text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h5 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">
                      Overview
                    </h5>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                      {selectedProject.longDesc}
                    </p>
                  </div>

                  {selectedProject.impact && selectedProject.impact.length > 0 && (
                    <div>
                      <h5 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                        Key Achievements & Impact
                      </h5>
                      <ul className="space-y-2">
                        {selectedProject.impact.map((point, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-300">
                            <span className="text-green-400 mr-2 flex-shrink-0 mt-0.5">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-gray-950 border-t border-gray-800 flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-xl text-sm transition-colors duration-200 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="bg-black/50 text-gray-400 py-6 text-center text-sm">
        © {new Date().getFullYear()} Parth Agarwal
      </footer>
    </div>
  );
}
