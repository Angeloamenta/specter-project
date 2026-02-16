"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefreshCw, Sparkles, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Showcase() {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="py-32 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
                <span className="text-orange-500 font-medium mb-4 block">Key Features</span>
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                    The first AI that truly <br />
                    understands websites.
                </h2>
                <p className="text-gray-400 text-lg mb-10">
                    Generating sites for any topic, in any style.
                </p>

                {/* Input Demo */}
                <div className="max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-full p-2 pl-6 flex items-center">
                    <Sparkles className="w-4 h-4 text-gray-400 mr-3" />
                    <span className="text-gray-400 text-sm">An 80's celestial punk 3D design studio portfolio.</span>
                    <button className="ml-auto flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors">
                        Generate <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Horizontal Scroll / Cards */}
            <div className="relative">
                {/* Scroll Container */}
                <div className="flex gap-8 overflow-x-auto px-6 pb-12 snap-x snap-mandatory scrollbar-hide">
                    {/* Card 1 */}
                    <div className="min-w-[85vw] md:min-w-[400px] aspect-[4/5] bg-purple-900/10 border border-white/10 rounded-3xl overflow-hidden relative group snap-center">
                        {/* Mock Content - Image */}
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                        <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1">
                            <span className="text-xs font-bold text-black">CONTACT</span>
                        </div>

                        <div className="absolute bottom-0 left-0 p-8 w-full">
                            <h3 className="text-3xl font-black text-white uppercase leading-none mb-2 text-glow">
                                THE FUTURE
                            </h3>
                            <p className="text-xs text-gray-400 max-w-[200px]">
                                Immersive experience. Our team creates digital artifacts.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 (Purple) */}
                    <div className="min-w-[90vw] md:min-w-[600px] aspect-video bg-[#2A0F55] border border-white/10 rounded-3xl overflow-hidden relative group snap-center shadow-[0_0_50px_rgba(150,0,255,0.2)]">
                        <div className="absolute inset-x-8 top-8 flex justify-between text-[10px] text-white/50 tracking-widest">
                            <span>ABOUT</span>
                            <span>STUDIO</span>
                            <span>EXHIBITION</span>
                            <span>SHOP</span>
                        </div>

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                            <h3 className="text-5xl md:text-6xl font-black text-[#FFD700] mb-4 drop-shadow-lg" style={{ textShadow: "4px 4px 0px #000" }}>
                                3D-DESIGN<br />STUDIO
                            </h3>
                            <button className="bg-white text-black px-8 py-2 rounded-full font-bold text-xs uppercase tracking-widest mt-4 hover:scale-105 transition-transform">
                                Book
                            </button>
                        </div>

                        {/* Floating 3D Elements Mockup */}
                        <div className="absolute bottom-8 right-8 w-20 h-20 bg-gradient-to-tr from-orange-400 to-pink-500 rounded-full blur-xl" />
                        <div className="absolute top-20 left-10 w-4 h-32 bg-white/20 rotate-12 blur-sm" />

                        {/* Refresh Button Overlay */}
                        <div className="absolute bottom-1/2 right-[-20px] translate-y-1/2 bg-white/10 backdrop-blur-md w-16 h-16 rounded-full flex items-center justify-center border border-white/20 z-20">
                            <RefreshCw className="w-6 h-6 text-white" />
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="min-w-[85vw] md:min-w-[400px] aspect-[4/5] bg-slate-900 border border-white/10 rounded-3xl overflow-hidden relative group snap-center">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
                        <div className="absolute top-8 right-8 text-[10px] text-gray-400 flex gap-4">
                            <span>STUDIO</span>
                            <span>EXHIBITION</span>
                        </div>

                        <div className="absolute bottom-0 left-0 p-8 w-full">
                            <h3 className="text-2xl font-mono text-white mb-2 uppercase">
                                Metropolis<br />of Tomorrow
                            </h3>
                            <p className="text-xs text-gray-500 mb-6">
                                Elevate your project with augmented reality integration.
                            </p>
                            <div className="border border-white/20 rounded-xl p-3 flex items-center justify-between">
                                <span className="text-[10px] text-yellow-500">Golden Kitty Awards</span>
                                <span className="text-lg font-bold">2023</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Fade masks for scroll feel */}
                <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black to-transparent pointer-events-none md:hidden" />
                <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black to-transparent pointer-events-none md:hidden" />
            </div>
        </section>
    );
}
