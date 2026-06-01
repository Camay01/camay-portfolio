import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import BlobButton from '../../components/BlobButton';

const About = () => {
    return (
        <section id="about" className="relative min-h-screen w-full bg-[#1f1f1f] text-white overflow-hidden">
            {/* Top-right menu button */}
            <header className="absolute top-6 right-6 z-20 flex items-center gap-4">
                {/* <button
                    aria-label="Open menu"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
                >
                    <div className="space-y-1.5">
                        <span className="block h-0.5 w-5 rounded-full bg-white" />
                        <span className="block h-0.5 w-7 rounded-full bg-white" />
                        <span className="block h-0.5 w-4 rounded-full bg-white" />
                    </div>
                </button> */}
            </header>

            {/* Center hero content */}
            <section className="relative z-10 flex min-h-screen items-center">
                <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center">
                    <p className="mb-6 text-sm font-medium tracking-[0.25em] text-neutral-400 uppercase">
                        ABOUT ME
                    </p>

                    <h1 className="max-w-4xl text-balance text-3xl sm:text-4xl md:text-[2.9rem] lg:text-[3.2rem] leading-snug md:leading-snug font-semibold text-neutral-50">
                        AI & Data Science Graduate with strong foundations in Computer Vision, Deep Learning, and Perception Systems.
                    </h1>

                    <p className="mt-8 max-w-3xl text-base md:text-lg text-neutral-300 leading-relaxed">
                        Proficient in Python with hands-on experience using PyTorch, TensorFlow, Keras, and OpenCV for real-world AI applications.
                        Skilled in data preprocessing, data analysis, and statistical modeling, with project experience in generative AI and real-world applications.
                    </p>

                    {/* CTA button group - Matches About1 style with hover sync and shake */}
                    <div className="mt-12 flex items-center premium-btn-group cursor-pointer">
                        <BlobButton
                            text="About Me"
                            className="premium-btn text-sm font-bold tracking-tight uppercase"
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
                </div>
            </section>

            {/* Bottom UI chrome */}
            <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-8 pb-8 text-xs text-neutral-300">
                {/* Scroll hint */}
                <div className="pointer-events-auto flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30">
                        <span className="block h-2 w-px animate-bounce bg-white" />
                    </div>
                    <span className="tracking-[0.25em] uppercase text-[0.65rem] text-neutral-400">
                        Scroll to Explore
                    </span>
                </div>

                {/* Short story pill */}
                <div className="pointer-events-auto flex items-center gap-4">
                    <span className="text-[0.7rem] tracking-[0.28em] uppercase text-neutral-400">
                        My Short Story
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/80 border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.85)]">
                        <span className="block h-0.5 w-3 rounded-full bg-white/80" />
                    </div>
                </div>
            </footer>

            {/* Subtle vignette and gradient overlays */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.04),_transparent_55%)] opacity-60" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1f1f1f] to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#1f1f1f] to-transparent" />
        </section>
    );
};

export default About;
