import React, { useRef, useEffect } from 'react';
import BlobButton from '../../components/BlobButton';
import { motion, useScroll, useTransform, useInView, animate } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Brain, Database, Code2, Zap } from 'lucide-react';
import cam from '../../assets/cam.jpeg';

import wpnDtctn from '../../assets/wpn-dtctn.jpg';
import med from '../../assets/med.jpg';
import Exp from '../Experience/Exp';
import Footer from '../Footer/Footer';
import Sport from "../../assets/sport.jpg";

import Automotion from '../../assets/automotion.jpg';
import Medai from "../../assets/medai.jpg"
import Sportai from "../../assets/sportclsc.jpg"
import Wpn from "../../assets/wpai.jpg"

const AboutContent = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress: localScroll } = useScroll({
        target: sectionRef,
        offset: ["start center", "end center"]
    });
    const pathLength = useTransform(localScroll, [0, 1], [0, 1]);

    return (
        <div ref={sectionRef} className="flex flex-col items-center gap-8 mb-12 relative z-10 w-full">
            {/* Centered Profile Image - Refined with squiggle at the end */}
            <div className="relative w-full max-w-5xl mx-auto px-6">
                <div className="rounded-lg overflow-hidden contrast-125 h-auto w-full">
                    <img
                        src={cam}
                        alt="Portrait of Cam"
                        className="w-full h-auto"
                    />
                </div>

                {/* Decorative Green Squiggle (SVG) - Scroll Linked Drawing */}
                <div className="absolute inset-y-0 right-0 w-[20%] md:w-[30%] pointer-events-none z-20 opacity-90 overflow-visible">
                    <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                        <motion.path
                            d="M 100,0 
                               C 50,0 0,100 0,250 
                               S 100,400 100,500 
                               S 0,650 0,750 
                               S 50,1000 100,1000"
                            fill="none"
                            stroke="#ccf381"
                            strokeWidth="8"
                            strokeLinecap="round"
                            style={{ pathLength }}
                        />
                    </svg>
                </div>
            </div>

            {/* Text and Stats Content */}
            <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 mt-8 text-left">
                {/* Left Column Text */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-3xl md:text-4xl font-semibold leading-tight text-neutral-900"
                >
                    Driving measurable growth and engagement through thoughtful design and engineering.
                </motion.h2>

                {/* Right Column Text */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                    className="text-neutral-600 leading-relaxed text-lg"
                >
                    Every product I build starts with understanding user goals and translating them into intuitive, high-performance experiences. From concept to launch, I focus on meaningful results—boosting user engagement, retention, and overall business impact.
                </motion.p>

                {/* Left Column Stat */}
                <div className="mt-8 text-left">
                    <div className="border-t border-neutral-400 w-full mb-8"></div>
                    <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 font-semibold mb-6">Years of Experience</p>
                    <h3 className="text-7xl md:text-[7.5rem] font-bold text-neutral-900 leading-none">
                        <CountUp to={1} suffix="+" duration={1} />
                    </h3>
                </div>

                {/* Right Column Stat */}
                <div className="mt-8 text-left">
                    <div className="border-t border-neutral-400 w-full mb-8"></div>
                    <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 font-semibold mb-6">Projects Completed</p>
                    <h3 className="text-7xl md:text-[7.5rem] font-bold text-neutral-900 leading-none">
                        <CountUp to={10} suffix="+" duration={3} />
                    </h3>
                </div>
            </div>
        </div>
    );
};

const About1 = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const bgColor = useTransform(
        scrollYProgress,
        [0.8, 1],
        ["#f3f4f6", "#141517"] // transition from gray-100 to footer color
    );

    return (
        <div ref={containerRef} className="w-full font-sans bg-black text-white">
            {/* --- CONTENT TRANSITION WRAPPER --- */}
            <motion.div
                style={{ backgroundColor: bgColor }}
                className="text-black w-full rounded-t-[3rem] relative z-20"
            >
                {/* 1. INFINITE MARQUEE */}
                <div className="py-8 border-b border-gray-200 overflow-hidden">
                    <MarqueeText />
                </div>

                {/* 2. PROFILE & STATS SECTION (Now scroll-synced) */}
                <div className="py-12 relative overflow-hidden">
                    <AboutContent />
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="border-t border-gray-300 my-12"></div>
                    </div>
                </div>

                {/* 3. HORIZONTAL SCROLL SERVICES SECTION */}
                <HorizontalScrollSection />

                {/* 4. LATEST WORK SECTION */}
                <ProjectSection />

                {/* --- JOURNEY SECTION --- */}
                <div className="max-w-6xl mx-auto px-6 py-24 text-center">
                    <div className="flex justify-center items-center mb-12 premium-btn-group cursor-pointer">
                        <BlobButton
                            text="projects"
                            className="premium-btn text-sm font-bold tracking-tight"
                            style={{
                                backgroundColor: '#d7ff33',
                                '--blob-color': '#000000',
                                '--blob-text': '#000000',
                                '--blob-text-hover': '#d7ff33',
                                '--border-width': '0px'
                            }}
                        />
                        <BlobButton
                            className="premium-btn w-14 h-14 rounded-full !p-0 flex items-center justify-center shadow-sm"
                            style={{
                                backgroundColor: '#d7ff33',
                                '--blob-color': '#000000',
                                '--blob-text': '#000000',
                                '--blob-text-hover': '#d7ff33',
                                '--border-width': '0px'
                            }}
                        >
                            <ArrowUpRight size={24} strokeWidth={2.5} />
                        </BlobButton>
                    </div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-4xl md:text-5xl lg:text-[2.75rem] font-semibold text-neutral-800 max-w-4xl mx-auto leading-[1.2]"
                    >
                        Explore my journey and the technologies that define my craft.
                    </motion.h2>
                </div>

                <Exp />
                <Footer />
            </motion.div>
        </div>
    );
};

const ProjectSection = () => {
    const projects = [
        {
            category: "Computer Vision & Security",
            title: "Wepon Detection",
            image: Wpn
        },
        {
            category: "AI Assistants & Healthcare",
            title: "Pharamacy GPT",
            image: Medai
        },
        {
            category: "Computer Vision & Analytics",
            title: "Sports Image Classification",
            image: Sportai
        },
        {
            category: "Automation & Integrations",
            title: "AI Automation",
            image: Automotion
        },
    ];

    return (
        <section className="bg-gray-100 pt-8 pb-16 px-6 md:px-20">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20 text-center md:text-left">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-4xl md:text-5xl font-medium leading-tight max-w-3xl text-neutral-900"
                    >
                        Discover my latest work and creative solutions that bring ideas to life
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                    {projects.map((project, index) => (
                        <div key={index} className="group cursor-pointer">
                            <div className="relative overflow-hidden aspect-[4/3] bg-neutral-200 rounded-sm mb-6">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-medium">
                                    {project.category}
                                </p>
                                <h3 className="text-xl font-medium text-neutral-900 group-hover:text-black transition-colors">
                                    {project.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- SUBCOMPONENTS ---

const MarqueeText = () => {
    return (
        <div className="flex whitespace-nowrap overflow-hidden select-none">
            <motion.div
                className="flex items-center"
                animate={{ x: "-50%" }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center">
                        <span className="text-6xl md:text-9xl font-bold uppercase tracking-tighter text-black px-4">
                            Ai - Developer
                        </span>
                        <span className="text-[#ccf381] text-6xl md:text-8xl px-4">♣</span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

const HorizontalScrollSection = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Tightened for 3 cards to avoid blank space
    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-35%"]);

    return (
        <section ref={targetRef} className="relative h-[130vh] bg-gray-100">
            <div className="sticky top-0 flex flex-col h-screen justify-center overflow-hidden">
                <div className="px-6 md:px-20 mb-8 max-w-2xl text-left">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-3xl md:text-4xl font-medium leading-tight text-neutral-900"
                    >
                        Transforming ideas into exceptional digital experiences through expertise and innovation
                    </motion.h2>
                </div>
                <motion.div style={{ x }} className="flex gap-8 pl-6 md:pl-20">
                    <Card
                        id="01"
                        title="Lead AI Engineer"
                        desc="Driving end-to-end development of AI products, from document extraction and knowledge retrieval to intelligent decision-support systems."
                        icon={<Brain size={32} />}
                    />
                    <Card
                        id="02"
                        title="AI Engineer"
                        desc="Worked on developing AI-based solutions including chatbot automation and image classification systems, focusing on improving accuracy, automation efficiency, and real-time application performance."
                        icon={<Brain size={32} />}
                    />
                    <Card
                        id="03"
                        title="AI Automation"
                        desc="Assisted in building and automating AI-driven workflows using automation tools and APIs, supported chatbot and backend process automation, and contributed to improving efficiency and reliability of automated systems."
                        icon={<Zap size={32} />}
                    />
                    <Card
                        id="04"
                        title="Data Science Intern"
                        desc="Worked on data preprocessing and machine learning model development, including neural network architectures such as CNNs and RNNs, and supported AI-driven dashboards using Power BI to improve data-driven decision making."
                        icon={<Database size={32} />}
                    />
                    <Card
                        id="05"
                        title="Python Developer"
                        desc=" Worked on building and deploying Python-based AI and ML tools, including API development and user interfaces, contributing to improved scalability, faster development workflows, and increased user engagement."
                        icon={<Code2 size={32} />}
                    />
                </motion.div>
            </div>
        </section>
    );
};

const Card = ({ id, title, desc, icon }) => {
    return (
        <div className="min-w-[350px] md:min-w-[450px] h-[400px] bg-gray-200/50 border border-gray-300 p-8 flex flex-col justify-between rounded-sm hover:bg-[#ccf381] hover:border-[#ccf381] transition-colors duration-500 group">
            <div className="flex justify-between items-start text-gray-400 group-hover:text-black/60 transition-colors">
                <div className="p-3 bg-[#ccf381] rounded-full text-black group-hover:bg-white transition-colors">
                    {icon}
                </div>
                <span className="text-xl font-mono">{id}</span>
            </div>

            <div className="space-y-4">
                <h3 className="text-3xl font-medium group-hover:text-black transition-colors">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-black/80 transition-colors">
                    {desc}
                </p>
            </div>
        </div>
    );
};

const CountUp = ({ to, suffix = '', duration = 2 }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (inView) {
            const node = ref.current;
            const controls = animate(0, to, {
                duration: duration,
                onUpdate: (value) => {
                    if (node) {
                        node.textContent = Math.floor(value) + suffix;
                    }
                }
            });
            return () => controls.stop();
        }
    }, [to, suffix, inView, duration]); // Added duration to dependency array

    return <span ref={ref}>0{suffix}</span>;
};

export default About1;