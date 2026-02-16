"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Brain, Cpu, Globe, Rocket, Zap, BarChart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const solutions = [
    {
        title: "Predictive Analytics",
        description: "Forecast future trends with unparalleled accuracy using our proprietary AI models.",
        icon: <BarChart className="w-8 h-8 text-[var(--primary)]" />,
        colSpan: "md:col-span-2",
    },
    {
        title: "Neural Networks",
        description: "Deep learning architectures designed to solve complex pattern recognition problems.",
        icon: <Brain className="w-8 h-8 text-[var(--secondary)]" />,
        colSpan: "md:col-span-1",
    },
    {
        title: "Global Automation",
        description: "Scale your operations worldwide with autonomous agents.",
        icon: <Globe className="w-8 h-8 text-pink-500" />,
        colSpan: "md:col-span-1",
    },
    {
        title: "Generative Design",
        description: "Create stunning visuals and prototypes in seconds.",
        icon: <Rocket className="w-8 h-8 text-orange-400" />,
        colSpan: "md:col-span-2",
    },
    {
        title: "Real-time Processing",
        description: "Latency-free decision making at the edge.",
        icon: <Zap className="w-8 h-8 text-yellow-400" />,
        colSpan: "md:col-span-3",
    },
];

export default function Solutions() {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(cardsRef.current, {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse",
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const addToCards = (el) => {
        if (el && !cardsRef.current.includes(el)) {
            cardsRef.current.push(el);
        }
    };

    return (
        <section ref={containerRef} className="py-32 px-4 max-w-7xl mx-auto relative z-10">
            <div className="mb-20 text-center">
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                    Intelligence <span className="text-[var(--primary)]">Unleashed</span>
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Our suite of AI-driven solutions powers the next generation of industry leaders.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {solutions.map((solution, index) => (
                    <div
                        key={index}
                        ref={addToCards}
                        className={`glass-card p-8 rounded-3xl relative overflow-hidden group hover:border-[var(--primary)] transition-colors duration-500 ${solution.colSpan} bg-[#050505]`}
                    >
                        {/* Tech Grid Background */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)] pointer-events-none" />

                        <div className="absolute top-0 right-0 p-32 bg-[var(--primary)] opacity-0 group-hover:opacity-10 blur-[80px] transition-opacity duration-700 pointer-events-none" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-4 bg-white/5 rounded-2xl w-fit backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform duration-500">
                                    {solution.icon}
                                </div>
                                <span className="font-mono text-xs text-gray-600 border border-white/5 px-2 py-1 rounded-full">
                                    SYS.0{index + 1}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold mb-3 group-hover:text-glow transition-all">
                                {solution.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {solution.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
