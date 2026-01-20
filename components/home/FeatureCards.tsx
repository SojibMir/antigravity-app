"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Server, Box, Fingerprint, Globe } from "lucide-react";

const techStack = [
    {
        icon: <Code className="w-8 h-8 text-yellow-500" />,
        title: "JavaScript & React",
        description: "Expert UI development building dynamic, responsive interfaces with modern React ecosystems.",
        gradient: "from-yellow-400/10 to-orange-500/10",
    },
    {
        icon: <Globe className="w-8 h-8 text-blue-500" />,
        title: "Next.js Framework",
        description: "Production-grade SSR, SSG, and API route handling for blazing fast web applications.",
        gradient: "from-blue-500/10 to-indigo-500/10",
    },
    {
        icon: <Server className="w-8 h-8 text-green-500" />,
        title: "Node.js & MongoDB",
        description: "Scalable backend architecture with NoSQL databases and RESTful API design.",
        gradient: "from-green-500/10 to-emerald-500/10",
    },
    {
        icon: <Box className="w-8 h-8 text-purple-500" />,
        title: "Three.js & WebGL",
        description: "Creating immersive 3D web experiences and interactive visualizations.",
        gradient: "from-purple-500/10 to-pink-500/10",
    },
    {
        icon: <Fingerprint className="w-8 h-8 text-red-500" />,
        title: "Firebase Auth",
        description: "Secure, real-time authentication and cloud infrastructure management.",
        gradient: "from-red-500/10 to-rose-500/10",
    },
];

export default function FeatureCards() {
    return (
        <div className="py-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
                    Tech Stack & Expertise
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                    Leveraging the latest technologies to build powerful solutions.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 p-4">
                {techStack.map((tech, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className={`relative p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br ${tech.gradient} backdrop-blur-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center`}
                    >
                        <div className="mb-4 p-3 bg-white dark:bg-black rounded-xl inline-block shadow-sm">
                            {tech.icon}
                        </div>
                        <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                            {tech.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                            {tech.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
