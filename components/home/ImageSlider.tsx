"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Code2, Layers, Database } from "lucide-react";
import { Button } from "@/components/ui/Button";

const slides = [
    {
        id: 1,
        title: "Full Stack Innovation",
        description: "Building scalable web applications with Next.js, React, and Node.js.",
        color: "from-blue-600 to-indigo-700",
        icon: <Code2 size={64} className="text-white opacity-80" />,
    },
    {
        id: 2,
        title: "3D Web Experiences",
        description: "Immersive interactive worlds created with Three.js and WebGL technology.",
        color: "from-purple-600 to-pink-600",
        icon: <Layers size={64} className="text-white opacity-80" />,
    },
    {
        id: 3,
        title: "Secure Backend Architecture",
        description: "Robust solutions using Firebase Auth, MongoDB, and Express for data integrity.",
        color: "from-emerald-600 to-teal-600",
        icon: <Database size={64} className="text-white opacity-80" />,
    },
];

export default function ImageSlider() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="relative w-full h-[600px] overflow-hidden rounded-3xl shadow-2xl mx-auto my-8 max-w-7xl group">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className={`absolute inset-0 bg-gradient-to-br ${slides[current].color} flex items-center justify-center`}
                >
                    <div className="text-center text-white px-4 max-w-4xl flex flex-col items-center">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="mb-6 p-4 bg-white/10 rounded-full backdrop-blur-md"
                        >
                            {slides[current].icon}
                        </motion.div>
                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight drop-shadow-lg"
                        >
                            {slides[current].title}
                        </motion.h2>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl leading-relaxed"
                        >
                            {slides[current].description}
                        </motion.p>
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Button variant="ghost" size="lg" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20">
                                View My Work
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            </AnimatePresence>

            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 text-white hover:bg-black/40 backdrop-blur-sm transition-colors opacity-0 group-hover:opacity-100"
            >
                <ChevronLeft size={32} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 text-white hover:bg-black/40 backdrop-blur-sm transition-colors opacity-0 group-hover:opacity-100"
            >
                <ChevronRight size={32} />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === current ? "bg-white w-8" : "bg-white/50 hover:bg-white/80"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
