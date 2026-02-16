"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const values = [
    {
        title: "Visionary",
        description: "We see what others don't. Predicting markets before they happen.",
        subtitle: "01"
    },
    {
        title: "Precision",
        description: "Every pixel, every line of code, crafted with absolute intent.",
        subtitle: "02"
    },
    {
        title: "Symbiosis",
        description: "The perfect union of human creativity and machine intelligence.",
        subtitle: "03"
    },
    {
        title: "Legacy",
        description: "Building the future foundations of digital interaction.",
        subtitle: "04"
    },
];

export default function Agency() {
    const sectionRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const scrollTween = gsap.to(containerRef.current, {
                xPercent: -100 * (values.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    pin: true,
                    scrub: 1,
                    end: "+=3000", // Controls the speed/length of the horizontal scroll
                },
            });

            // Optional: Add parallax or other animations linked to the horizontal scroll container
            values.forEach((_, i) => {
                // Add animation logic here if needed
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative h-screen overflow-hidden bg-[var(--background)]">
            <div className="absolute top-8 left-8 z-10">
                <h2 className="text-xl font-bold tracking-widest text-[var(--secondary)] uppercase">
                    Agency DNA
                </h2>
            </div>

            <div ref={containerRef} className="flex h-full w-[400vw]">
                {values.map((item, index) => (
                    <div
                        key={index}
                        className="w-screen h-full flex flex-col justify-center items-start px-12 md:px-32 border-r border-white/5 relative"
                    >
                        <span className="text-[20vw] font-bold text-white/5 absolute -bottom-20 right-0 leading-none select-none">
                            {item.subtitle}
                        </span>

                        <h3 className="text-6xl md:text-9xl font-bold mb-8 relative z-10">
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                                {item.title}
                            </span>
                        </h3>

                        <p className="text-xl md:text-3xl text-gray-400 max-w-2xl relative z-10 leading-relaxed">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
