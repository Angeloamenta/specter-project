"use client";

import { Sparkles, Check } from "lucide-react";

export default function Roadmap() {
    return (
        <section className="py-32 bg-transparent px-6">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">

                {/* Left: Timeline */}
                <div>
                    <div className="flex items-center gap-4 mb-16">
                        <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                            <Check className="w-5 h-5 text-black" />
                        </div>
                        <div className="bg-white px-3 py-1 rounded text-sm font-bold text-black">Shipped</div>
                        <span className="text-white font-medium">in Beta</span>
                    </div>

                    <div className="space-y-6 relative border-l border-white/10 pl-8 ml-4">
                        {/* Card 1 */}
                        <div className="bg-[#1a1a2e] p-6 rounded-2xl border border-white/10 group hover:border-blue-500/50 transition-colors">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                                    <Sparkles className="w-5 h-5 text-blue-400" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">Text to website</h3>
                                    <p className="text-gray-400 text-sm">The first, but hardest step!</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 flex items-center gap-4 -ml-12 mb-6">
                            <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center" />
                            <div className="bg-[#2a2a40] px-3 py-1 rounded text-sm font-bold text-blue-300">In progress</div>
                            <span className="text-white font-medium">for 1.0</span>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-[#2a2a35] p-6 rounded-2xl border border-white/10">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <div className="w-4 h-4 border border-white/50 transform rotate-45" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">AI-generated 3D</h3>
                                    <p className="text-gray-400 text-sm">Generate true 3D sites with 3D assets.</p>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-[#2a2a35] p-6 rounded-2xl border border-white/10">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <Sparkles className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">AI-generated animations</h3>
                                    <p className="text-gray-400 text-sm">Generation of interactive site animations.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#1a1a1a] p-4 rounded-xl text-gray-500 text-sm">
                            ... and much more! <span className="underline decoration-gray-600 cursor-pointer hover:text-white">See full roadmap</span>
                        </div>
                    </div>
                </div>

                {/* Right: Big Promo Card */}
                <div className="h-full flex flex-col items-center justify-center text-center">
                    <p className="text-gray-400 mb-2">Your support is vital.</p>
                    <p className="text-gray-400 mb-8 max-w-sm mx-auto">With every subscription, you fund the R&D of Dora AI.</p>

                    <div className="w-full aspect-square bg-gradient-to-br from-blue-600 to-orange-600 rounded-[40px] p-1 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-black/20" />
                        <div className="absolute inset-1 bg-gradient-to-br from-[#3E64FF] to-[#020014] rounded-[36px] flex flex-col items-center justify-center relative overflow-hidden">
                            {/* Big Glowing Orb Logo */}
                            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-orange-400 to-blue-500 flex items-center justify-center mb-6 shadow-[0_0_60px_rgba(62,100,255,0.6)] relative z-10 animate-pulse-slow">
                                <Sparkles className="w-16 h-16 text-white drop-shadow-[0_0_10px_white]" />
                            </div>

                            <h2 className="text-5xl font-bold text-white mb-4 relative z-10">Dora AI</h2>
                            <span className="bg-white/10 text-white px-4 py-1 rounded-full text-lg font-medium backdrop-blur-md border border-white/10 relative z-10">
                                9.0
                            </span>

                            {/* Background Effects */}
                            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-transparent to-blue-900/50 mix-blend-overlay" />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
