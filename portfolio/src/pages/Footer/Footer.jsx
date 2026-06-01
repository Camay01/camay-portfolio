import React, { useState, useEffect } from "react";
import Magnetic from "./Magnetic"; // Import the component above
import RollingText from "./RollingText";
import { motion } from "framer-motion";

export default function Footer() {
    const [time, setTime] = useState("");

    // Logic for the live time "3:58 PM UTC+2"
    useEffect(() => {
        const updateTime = () => {
            const date = new Date();
            const options = {
                hour: "numeric",
                minute: "numeric",
                hour12: true,
                timeZoneName: "short",
            };

            setTime(date.toLocaleTimeString("en-US", options));
        };
        updateTime();
        const timer = setInterval(updateTime, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div
            className="relative h-screen w-full bg-[#141517] text-white overflow-hidden flex flex-col justify-end pt-10 px-10 pb-0 gap-40"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            {/* --- Top Section: Links & Buttons --- */}
            <div className="flex w-full justify-between items-start z-10">

                {/* Left Columns */}
                <div className="flex gap-16 text-sm font-light">
                    {/* Column 1 */}
                    <div className="flex flex-col gap-4">
                        <h3 className="text-gray-500 uppercase tracking-wider text-xs font-bold mb-2">Links</h3>
                        <LinkItem text="Home" />
                        <LinkItem text="Work" />
                        <LinkItem text="About" />
                        <LinkItem text="Contact" />
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-4">
                        <h3 className="text-gray-500 uppercase tracking-wider text-xs font-bold mb-2">Socials</h3>
                        <LinkItem text="Email" href="mailto:camayjills24@gmail.com" />
                        <LinkItem text="LinkedIn" href="https://www.linkedin.com/in/camay-jills-b339611b8" />
                        <LinkItem text="Instagram" href="https://www.instagram.com/camayjills/" />
                        <LinkItem text="Twitter" href="https://x.com/Camay001" />
                    </div>

                    {/* Column 3 - Time */}
                    <div className="flex flex-col gap-4">
                        <h3 className="text-gray-500 uppercase tracking-wider text-xs font-bold mb-2">Local Time</h3>
                        <span className="text-gray-300">{time || "Loading..."}</span>
                    </div>

                    {/* Column 4 - Version */}
                    <div className="flex flex-col gap-4">
                        <h3 className="text-gray-500 uppercase tracking-wider text-xs font-bold mb-2">Version</h3>
                        <span className="text-gray-300">2026 © Edition</span>
                    </div>
                </div>

                {/* Right Side: Magnetic Buttons */}
                <div className="flex flex-col items-end gap-4">
                    {/* <Magnetic>
                        <button className="border border-gray-600 rounded-full px-6 py-3 hover:bg-white hover:text-black transition-colors duration-300 text-sm">
                            +213 770 577 865
                        </button>
                    </Magnetic> */}
                    <Magnetic>
                        <a href="mailto:mailtesting@gmail.com">
                            <button className="bg-transparent border border-gray-600 rounded-full px-6 py-3 hover:bg-white hover:text-black transition-colors duration-300 text-sm">
                                camayjills24@gmail.com
                            </button>
                        </a>
                    </Magnetic>
                </div>
            </div>

            <div className="flex flex-col items-center justify-end pointer-events-none">
                {/* Giant Text with Spawn Animation */}
                <motion.h1
                    className="text-[26vw] md:text-[18vw] leading-[0.8] font-medium tracking-tighter text-white select-none z-0"
                >
                    CAMAY
                </motion.h1>
            </div>
        </div>
    );
}

// Enhanced Link Component with Rolling Text effect
function LinkItem({ text, href = "#" }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer relative group w-fit flex items-center"
        >
            <RollingText text={text} isHovered={isHovered} />
        </a>
    );
}