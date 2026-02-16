"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const containerRef = useRef(null);
    const planetRef = useRef(null);
    const textRef = useRef(null);
    const cardStackRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // 1. Planet & Text Entry
            tl.from(planetRef.current, { scale: 0.5, opacity: 0, duration: 2, ease: "power2.out" })
                .from(textRef.current, { y: 50, opacity: 0, duration: 1, ease: "power3.out" }, "-=1.5");

            // 2. Card Cascade Animation (Scroll Driven)
            const cards = gsap.utils.toArray(".hero-card");

            gsap.to(cards, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
                y: (i) => -200 * (i + 1), // Move up at different speeds
                scale: (i) => 1 - (i * 0.05), // Slight scale down
                opacity: (i) => 1 - (i * 0.2), // Fade out slightly
                rotateX: 10, // 3D Tilt
                z: (i) => -100 * i,
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[150vh] flex flex-col items-center pt-32 overflow-hidden bg-transparent perspective-1000"
        >
            {/* Top Planet Glow */}
            <div
                ref={planetRef}
                className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] rounded-full planet-glow z-0 pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(62,100,255,0.4) 0%, rgba(0,0,0,0) 70%)",
                    boxShadow: "0 -20px 100px rgba(62,100,255,0.2)"
                }}
            />

            {/* Hero Content */}
            <div className="z-10 text-center max-w-4xl mx-auto px-4 mb-24 relative">
                <div ref={textRef} className="space-y-8">
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl">
                        Sites beyond imagination <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                            one prompt away.
                        </span>
                    </h1>

                    {/* AI Input Simulation */}
                    <div className="max-w-xl mx-auto mt-10 relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-75 group-hover:opacity-100 blur transition duration-1000 group-hover:duration-200" />
                        <div className="relative px-8 py-4 bg-black rounded-full leading-none flex items-center shadow-2xl border border-white/10">
                            <span className="text-gray-400 mr-4">✨</span>
                            <span className="text-gray-300 font-light text-lg">Generate a 3D portfolio site...</span>
                            <button className="ml-auto bg-[#1a1a1a] hover:bg-[#333] text-white text-xs px-4 py-2 rounded-full transition-colors border border-white/10">
                                Generate
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cascading Cards Visual */}
            <div ref={cardStackRef} className="relative z-10 w-full max-w-5xl px-4 perspective-1000 perspective-origin-top">
                {/* Layered interfaces imitating the reference */}
                {[1, 2, 3].map((item, i) => (
                    <div
                        key={i}
                        className="hero-card absolute left-1/2 -translate-x-1/2 w-full md:w-[800px] aspect-video bg-[#050505] border border-white/10 rounded-2xl shadow-2xl overflow-hidden origin-top"
                        style={{
                            top: `${i * 180}px`,
                            zIndex: 30 - i,
                            transform: `scale(${1 - i * 0.05})`,
                        }}
                    >
                        {/* Mock UI Content */}
                        <div className="w-full h-8 bg-black/50 border-b border-white/5 flex items-center px-4 space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/20" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                            <div className="w-3 h-3 rounded-full bg-green-500/20" />
                        </div>
                        <div className="p-8 flex items-center justify-center h-full relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
                            <div className="text-center opacity-50 relative z-10">
                                <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full mb-4 blur-xl animate-pulse" />
                                <p className="font-mono text-sm text-gray-500">Interface Layer 0{item}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
