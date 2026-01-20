"use client";

import { motion } from "framer-motion";
import { Github, Globe, Linkedin, Code2, Layers } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 mb-6"
          >
            About Me
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
            I'm a Full Stack Developer passionate about building accessible, pixel-perfect, and performant web experiences.
          </motion.p>
        </div>

        {/* Bio Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My Journey</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              With a deep expertise in the JavaScript ecosystem, I specialize in building full-stack applications using <strong>Next.js, React, Node.js, and MongoDB</strong>. I also enjoy creating immersive 3D experiences on the web using <strong>Three.js</strong>.
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              I have extensive experience with <strong>Firebase Auth</strong> for secure user management and real-time data synchronization. My goal is to always write clean, maintainable, and efficient code.
            </p>

            <div className="flex gap-4 pt-4">
              <Link href="https://github.com" target="_blank">
                <Button variant="outline" className="gap-2">
                  <Github size={20} /> GitHub
                </Button>
              </Link>
              <Link href="https://linkedin.com" target="_blank">
                <Button variant="outline" className="gap-2">
                  <Linkedin size={20} /> LinkedIn
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[400px] rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 overflow-hidden shadow-2xl flex items-center justify-center p-8"
          >
            {/* Tech Cloud Visual */}
            <div className="grid grid-cols-2 gap-8 text-center">
              <div className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <Code2 size={48} className="text-blue-500" />
                <span className="font-mono">React/Next</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <Globe size={48} className="text-green-500" />
                <span className="font-mono">Node/Mongo</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <Layers size={48} className="text-purple-500" />
                <span className="font-mono">Three.js</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <Github size={48} className="text-white" />
                <span className="font-mono">Open Source</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
