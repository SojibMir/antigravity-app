"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Github, Twitter } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginForm() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            // Handle login logic here
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
        >
            <div className="relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-black/50 backdrop-blur-xl p-8 shadow-2xl">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                        Welcome Back
                    </h1>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Please enter your details to sign in
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        id="email"
                        type="email"
                        label="Email"
                        placeholder="hello@example.com"
                        required
                        className="pl-10" // Add padding for icon if we had one inside Input, but here we'll wrapper it differently conceptually or just standard.
                    // Actually let's just use standard Input for now.
                    />

                    <div className="space-y-1">
                        <Input
                            id="password"
                            type="password"
                            label="Password"
                            placeholder="••••••••"
                            required
                        />
                        <div className="flex justify-end">
                            <Link
                                href="/forgot-password"
                                className="text-xs font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400"
                            >
                                Forgot password?
                            </Link>
                        </div>
                    </div>

                    <Button type="submit" className="w-full" isLoading={isLoading}>
                        Sign In <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200 dark:border-gray-800" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-white dark:bg-black px-2 text-gray-500">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Button type="button" variant="outline" className="w-full">
                            <Github className="mr-2 h-4 w-4" /> Github
                        </Button>
                        <Button type="button" variant="outline" className="w-full">
                            <Twitter className="mr-2 h-4 w-4" /> Twitter
                        </Button>
                    </div>
                </form>

                <p className="mt-8 text-center text-xs text-gray-600 dark:text-gray-400">
                    Don't have an account?{" "}
                    <Link
                        href="/register"
                        className="font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400 hover:underline"
                    >
                        Sign up for free
                    </Link>
                </p>
            </div>
        </motion.div>
    );
}
