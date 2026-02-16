"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export default function Contact() {
    const containerRef = useRef(null);

    return (
        <footer ref={containerRef} className="bg-transparent relative overflow-hidden pt-32 pb-12">

            {/* CTA Section */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 mb-32">
                {/* Background Horizon Glow */}
                <div className="absolute top-[60%] left-1/2 -translate-x-1/2 w-[120%] h-[500px] bg-white/5 blur-[120px] rounded-[100%] pointer-events-none" />

                <h2 className="text-5xl md:text-7xl font-bold text-white mb-10 tracking-tight">
                    Your next big idea's just<br />
                    one prompt away.
                </h2>

                <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-gray-400 font-medium mb-16 text-sm md:text-base">
                    <span>120 free credits</span>
                    <span>Custom AI copy</span>
                    <span>80+ design styles</span>
                    <span>Free deploy</span>
                </div>

                <button className="group relative w-full max-w-md h-24 rounded-full overflow-hidden transition-transform hover:scale-105">
                    {/* Button Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-indigo-600 to-blue-600" />

                    {/* Glass Overlay */}
                    <div className="absolute inset-[2px] bg-black/20 rounded-full backdrop-blur-sm flex items-center justify-center border border-white/20 group-hover:bg-white/10 transition-colors">
                        <span className="text-4xl md:text-5xl font-semibold text-white mr-4 tracking-tight">Get Started</span>
                        <ArrowRight className="w-10 h-10 text-white" />
                    </div>
                </button>
            </div>

            {/* Footer Links */}
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 border-t border-white/5 pt-16 relative z-10">
                <div className="col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                            <div className="w-4 h-4 bg-black rounded-full" />
                        </div>
                        <span className="text-xl font-bold text-white">dora</span>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-6">Explore</h4>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li className="hover:text-white cursor-pointer transition-colors">Templates</li>
                        <li className="hover:text-white cursor-pointer transition-colors">From Figma to Dora</li>
                        <li className="hover:text-white cursor-pointer transition-colors">
                            Dora AI <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded ml-1 text-white">BETA</span>
                        </li>
                        <li className="hover:text-white cursor-pointer transition-colors">
                            Dora AI - Figma Plugin <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded ml-1 text-white">NEW</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-6">Company</h4>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-6">Resources</h4>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li className="hover:text-white cursor-pointer transition-colors">Updates</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Help center</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Pricing</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Dora Community</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Become an Ambassador</li>
                        <li className="hover:text-white cursor-pointer transition-colors">Educational Discounts</li>
                    </ul>
                </div>
            </div>

        </footer>
    );
}
