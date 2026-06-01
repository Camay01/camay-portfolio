// Exp.jsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const experiences = [
  {
    company: "INDOCERT",
    role: "Lead AI Engineer",
    desc: "Leading the design and deployment of AI-powered document intelligence, RAG systems, and domain-specific advisory solutions.",
    period: "MAR 2026 - Present",
  },
  {
    company: "The DBC Corporation",
    role: "AI Engineer",
    desc: "AI Developer focused on creating and deploying real-world AI solutions, including intelligent chatbots, automated workflows, and computer vision systems.",
    period: "AUG 2025 – FEB 2026",
  },
  {
    company: "THE DBC Corporation",
    role: "AI Automation Intern",
    desc: "Focused on building intelligent workflow automations by integrating AI models, APIs, and no-code tools to streamline business processes.",
    period: "JUN 2025 - AUG 2025",
  },
  {
    company: "RUBIXE",
    role: "Data Science Intern",
    desc: "Hands-on experience in data preprocessing, machine learning, neural networks, and building AI-powered dashboards to drive data-driven decisions.",
    period: "SEP 2024 - MAR 2025",
  },
  {
    company: "Kites Software Pvt Ltd",
    role: "Python Developer Intern",
    desc: "Python Developer Intern experienced in building scalable AI-powered APIs and user-friendly ML applications using FastAPI, Flask, and Streamlit for production environments.",
    period: "MAY 2023 – JUN 2023",
  },
  // {
  //   company: "Fintechracy",
  //   role: "Frontend Developer (Full-time)",
  //   desc: "Developed a mobile-first PWA for financial management with offline storage and performance optimization.",
  //   period: "Nov 2023 – Mar 2024",
  // },
  // {
  //   company: "Codinter",
  //   role: "Software Engineer Intern",
  //   desc: "Worked on enterprise desktop apps using .NET and C#, gaining foundational experience in backend systems.",
  //   period: "Jul 2022 – Sep 2023",
  // },
];

const Marquee = ({ text, direction = 1, className }) => {
  return (
    <div className={`flex overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="flex gap-4 py-2"
        animate={{ x: direction === 1 ? [0, -1000] : [-1000, 0] }}
        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-xl font-bold uppercase tracking-wider mx-4">
            {text} •
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default function Exp() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Transition from Light (gray-200) to Dark (zinc-900) and back
  // Adjust these values based on where you want the transition to trigger
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.1, 0.8, 1],
    ["#e5e7eb", "#09090b", "#09090b", "#141517"]
  );

  const textColor = useTransform(
    scrollYProgress,
    [0, 0.1, 0.8, 1],
    ["#1f1f1f", "#ffffff", "#ffffff", "#ffffff"]
  );

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      ref={containerRef}
      style={{ backgroundColor, color: textColor }}
      className="relative w-full min-h-[300vh] py-20 transition-colors duration-500 overflow-hidden"
    >
      {/* Decorative Green Squiggles from About1 - Linked to Scroll */}
      <div className="absolute inset-y-0 left-0 w-[10%] md:w-[15%] pointer-events-none z-0 opacity-20 md:opacity-60 overflow-visible">
        <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-full h-full overflow-visible">
          <motion.path
            d="M 0,0 
               C 50,0 100,100 100,250 
               S 0,400 0,500 
               S 100,650 100,750 
               S 50,1000 0,1000"
            fill="none"
            stroke="#b9db74"
            strokeWidth="6"
            strokeLinecap="round"
            style={{
              pathLength,
              filter: "drop-shadow(0 0 8px rgba(204, 243, 129, 0.8))"
            }}
          />
        </svg>
      </div>

      <div className="absolute inset-y-0 right-0 w-[10%] md:w-[15%] pointer-events-none z-0 opacity-20 md:opacity-60 overflow-visible">
        <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-full h-full overflow-visible">
          <motion.path
            d="M 100,0 
               C 50,0 0,100 0,250 
               S 100,400 100,500 
               S 0,650 0,750 
               S 50,1000 100,1000"
            fill="none"
            stroke="#b9db74"
            strokeWidth="6"
            strokeLinecap="round"
            style={{
              pathLength,
              filter: "drop-shadow(0 0 8px rgba(204, 243, 129, 0.8))"
            }}
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative">
        {/* Timeline Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-zinc-700 transform -translate-x-1/2 hidden md:block" />

        {/* Animated Green Line following scroll */}
        <motion.div
          className="absolute left-0 md:left-1/2 top-0 w-[2px] bg-lime-400 shadow-[0_0_15px_rgba(163,230,53,1),0_0_30px_rgba(163,230,53,0.4)] transform -translate-x-1/2 origin-top hidden md:block z-10"
          style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
        />

        <div className="space-y-135">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} data={exp} index={index} />
          ))}
        </div>
      </div>

      {/* Crossing Marquees at the bottom */}
      <div className="relative mt-40 h-64 overflow-hidden flex items-center justify-center">
        {/* <div className="absolute w-full rotate-3 bg-black text-white py-4 z-10 scale-110">
          <Marquee text="Custom Web Experiences • Innovative Self-Made Creative" direction={1} />
        </div> */}
        {/* <div className="absolute w-full -rotate-3 bg-black text-white py-4 z-20 scale-110">
          <Marquee text="Driven by Passion, Built with Code • Digital Solutions" direction={-1} />
        </div> */}
      </div>
    </motion.div>

  );
}

const ExperienceItem = ({ data, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  // Alternating layout
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className={`flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
        }`}
    >
      {/* Empty Side for alignment */}
      <div className="w-full md:w-5/12" />

      {/* Center Dot */}
      <div className="relative z-20 hidden md:flex items-center justify-center w-2/12">
        <div className="w-4 h-4 rounded-full bg-zinc-800 border-2 border-zinc-600" />
      </div>

      {/* Content Side */}
      <div className={`w-full md:w-5/12 ${isLeft
        ? "text-left md:pl-16"
        : "text-left md:text-right md:pr-16"
        }`}>
        <h3 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{data.company}</h3>
        <h4 className="text-xl md:text-2xl text-zinc-400 mb-6 font-medium">{data.role}</h4>
        <p className="text-lg md:text-xl leading-relaxed text-zinc-300 mb-6 font-light">
          {data.desc}
        </p>
        <span className="text-zinc-500 font-mono text-sm tracking-widest block uppercase">{data.period}</span>
      </div>
    </motion.div>
  );
};