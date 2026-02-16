"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/50 backdrop-blur-md py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {/* Logo */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white to-gray-400" />
                    <span className="text-xl font-bold tracking-tight">AI landing</span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                    <Link href="#" className="hover:text-white transition-colors">Overview</Link>
                    <Link href="#" className="hover:text-white transition-colors">Features</Link>
                    <Link href="#" className="hover:text-white transition-colors">Roadmap</Link>
                    <Link href="#" className="hover:text-white transition-colors">FAQ</Link>
                    <Link href="#" className="hover:text-white transition-colors">About</Link>
                </div>

                <button className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-6 py-2 rounded-full text-sm font-medium transition-all backdrop-blur-sm">
                    Get Started →
                </button>
            </div>
        </nav>
    );
}
