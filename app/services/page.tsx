"use client";

import { motion } from "framer-motion";
import { AppWindow, Layers, ServerCog, Database, ShieldCheck, Rocket } from "lucide-react";

const services = [
    {
        icon: <AppWindow className="w-12 h-12 text-blue-500" />,
        title: "Full Stack Web Development",
        description: "End-to-end web application development using the MERN stack (MongoDB, Express, React, Node.js) and Next.js.",
    },
    {
        icon: <Layers className="w-12 h-12 text-purple-500" />,
        title: "3D & Interactive Experiences",
        description: "Creating immersive web experiences with Three.js and WebGL, bringing your brand to life in 3D.",
    },
    {
        icon: <ServerCog className="w-12 h-12 text-green-500" />,
        title: "API Design & Development",
        description: "Robust RESTful and GraphQL API architecting for scalable and secure data communication.",
    },
    {
        icon: <Database className="w-12 h-12 text-yellow-500" />,
        title: "Database Architecture",
        description: "Optimized database schema design and management using MongoDB and PostgreSQL.",
    },
    {
        icon: <ShieldCheck className="w-12 h-12 text-red-500" />,
        title: "Auth & Security",
        description: "Implementation of secure authentication flows using Firebase Auth, OAuth, and JWT strategies.",
    },
    {
        icon: <Rocket className="w-12 h-12 text-orange-500" />,
        title: "Performance Optimization",
        description: "Speed optimization, SEO enhancements, and Core Web Vitals improvements for maximum reach.",
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-gray-50 dark:bg-black pt-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 mb-6"
                    >
                        My Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
                    >
                        Specialized technical solutions for modern businesses.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="p-8 rounded-2xl bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all hover:border-purple-500/50"
                        >
                            <div className="mb-6 p-4 bg-gray-50 dark:bg-black rounded-2xl inline-block">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
