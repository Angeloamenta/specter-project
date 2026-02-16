"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Pipeline() {
    const containerRef = useRef(null);
    const uiRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(uiRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                    end: "bottom 70%",
                    scrub: 1,
                },
                y: 100,
                opacity: 0,
                scale: 0.9,
                rotateX: 10,
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-24 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
                {/* Left: Text Content */}
                <div className="space-y-12">
                    <div>
                        <span className="text-orange-500 font-medium mb-4 block">AI Pipeline</span>
                        <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
                            Building sites,<br />
                            end-to-end.
                        </h2>
                    </div>

                    <div className="space-y-8 relative pl-8 border-l border-white/10">
                        <div className="absolute left-[-1.5px] top-0 h-1/4 w-[3px] bg-gradient-to-b from-orange-400 to-transparent shadow-[0_0_10px_orange]" />

                        <div className="relative">
                            <h3 className="text-2xl font-bold text-white mb-2">Analyzing prompt...</h3>
                            <p className="text-gray-400">Dora AI helps determine the subject and style of your site.</p>
                        </div>
                        <div className="opacity-50">
                            <h3 className="text-2xl font-bold text-white mb-2">Crafting designs...</h3>
                            <p className="text-gray-400">Next, it helps craft original images and copy within a responsive layout.</p>
                        </div>
                        <div className="opacity-50">
                            <h3 className="text-2xl font-bold text-white mb-2">Tweak, iterate, publish!</h3>
                            <p className="text-gray-400">The site's generated — your turn to bring out the design chops.</p>
                        </div>
                    </div>

                    <button className="bg-gradient-to-r from-gray-800 to-gray-900 border border-white/20 text-white px-8 py-3 rounded-full font-medium hover:scale-105 transition-transform">
                        Get Started →
                    </button>
                </div>

                {/* Right: Floating UI Mockup */}
                <div className="relative perspective-1000">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-orange-500/10 blur-[100px] rounded-full" />

                    {/* Main Editor Window */}
                    <div ref={uiRef} className="bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-2xl relative z-10 w-full aspect-square md:aspect-[4/3] flex flex-col">
                        {/* Toolbar */}
                        <div className="h-12 bg-[#1a1a1a] border-b border-white/5 flex items-center justify-between px-4">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-white/10" />
                            </div>
                            <div className="flex gap-4 opacity-50">
                                <div className="w-5 h-5 rounded border border-white/20" />
                                <div className="w-5 h-5 rounded border border-white/20" />
                                <div className="w-5 h-5 rounded border border-white/20" />
                            </div>
                            <div className="w-16 h-6 bg-white/10 rounded-full" />
                        </div>

                        {/* Canvas Area */}
                        <div className="flex-1 bg-black p-8 flex items-center justify-center relative">

                            {/* Floating Prompt Modal */}
                            <div className="w-[320px] bg-[#1a1a1a]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
                                <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/5">
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-white" />
                                        <span className="text-sm font-medium text-white">AI</span>
                                    </div>
                                    <X className="w-4 h-4 text-gray-500" />
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs text-gray-500 block mb-2">Landing page of</label>
                                        <div className="bg-[#111] border border-white/10 rounded-lg p-3 text-white text-sm">
                                            VR Headset, Vision Pro
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs text-gray-500 block mb-2">In the Style of</label>
                                        <div className="bg-[#111] border border-white/10 rounded-lg p-3 text-white text-sm">
                                            Minimalist, 3D, Commercial, High quality, Hyper realist<span className="animate-pulse">|</span>
                                        </div>
                                    </div>

                                    <button className="w-full bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg text-sm font-medium transition-colors border border-white/5">
                                        Generate
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
