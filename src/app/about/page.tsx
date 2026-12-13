import React from 'react';
import Link from 'next/link';
import { Code, BookOpen, Layers, MonitorPlay, Zap, ArrowLeft } from 'lucide-react';

export const metadata = {
    title: 'About StudyTheSkill and lesson corrections',
    description: 'Meet the maintainer, see how we check course material and report a correction.',
    alternates: { canonical: '/about' },
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#0b1a2b] text-white selection:bg-[#04AA6D] selection:text-white pb-20">
            {/* Header / Nav */}
            <nav className="bg-[#0b1a2b]/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
                <div className="max-w-5xl mx-auto px-6 h-[60px] flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 group hover:opacity-80 transition-opacity">
                        <ArrowLeft size={20} className="text-slate-400 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-bold text-sm text-slate-300">Back to Home</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="bg-gradient-to-br from-[#04AA6D] to-[#028A58] p-1.5 rounded-md">
                            <Code size={18} className="text-white" />
                        </div>
                        <span className="font-extrabold text-xl tracking-wide bg-gradient-to-r from-[#04AA6D] to-[#2ecc71] bg-clip-text text-transparent">
                            STS
                        </span>
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-6 pt-16 md:pt-24 space-y-20">
                {/* Hero Section */}
                <section className="text-center space-y-6 animate-fade-in">
                    <div className="inline-flex items-center justify-center p-3 bg-[#047857]/20 rounded-2xl mb-4 border border-[#047857]/30">
                        <Code size={40} className="text-[#04AA6D]" />
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
                        About <span className="bg-gradient-to-r from-[#04AA6D] to-[#2ecc71] bg-clip-text text-transparent">StudyTheSkill</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        We believe that Computer Science should be accessible, visual, and engaging. Our mission is to transform complex academic concepts into intuitive, interactive experiences.
                    </p>
                </section>

                {/* Our Story / Mission */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                            <span className="w-8 h-1 bg-[#04AA6D] rounded-full inline-block"></span>
                            The Vision
                        </h2>
                        <div className="space-y-4 text-slate-300 leading-relaxed">
                            <p>
                                Welcome to <strong className="text-white">StudyTheSkill</strong>—a free learning platform built specifically for students who find traditional textbooks dry and hard to follow.
                            </p>
                            <p>
                                We noticed a gap in CS education: powerful concepts like B-Trees, Database Normalization, and Memory Management are often buried in dense paragraphs of text.
                            </p>
                            <p>
                                That's why we created this platform. By combining <strong className="text-[#2ecc71]">step-by-step visual animations</strong>, interactive coding environments, and exam-focused insights, we aim to make learning not just easier, but actually enjoyable.
                            </p>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 rounded-2xl shadow-xl">
                        <h3 className="text-xl font-bold mb-6 text-white text-center">What We Offer</h3>
                        <ul className="space-y-5">
                            {[
                                { icon: <MonitorPlay className="text-emerald-400" size={24} />, title: "Interactive Visuals", desc: "No more static diagrams. Click through algorithms." },
                                { icon: <BookOpen className="text-blue-400" size={24} />, title: "Exam-Ready Content", desc: "Targeted 'Exam Angle' tips to help you score high." },
                                { icon: <Layers className="text-amber-400" size={24} />, title: "Comprehensive Modules", desc: "From basic arrays to complex database joins." },
                                { icon: <Zap className="text-rose-400" size={24} />, title: "Free Forever", desc: "High-quality education shouldn't be hidden behind a paywall." }
                            ].map((feature, idx) => (
                                <li key={idx} className="flex gap-4 items-start">
                                    <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-700 mt-0.5">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-200">{feature.title}</h4>
                                        <p className="text-sm text-slate-400">{feature.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section id="corrections" className="scroll-mt-20 space-y-5 rounded-3xl border border-emerald-600/40 bg-emerald-950/30 p-8 md:p-12">
                    <h2 className="text-3xl font-bold">Who maintains the lessons?</h2>
                    <p className="leading-relaxed text-slate-300">
                        <a className="text-emerald-300 underline" href="https://github.com/lokesh267272">Lokesh Sunkara</a> maintains StudyTheSkill.
                        The lessons, diagrams and quiz answers live together in our public repository.
                        When checking a lesson, we compare its explanation with the example, trace the steps in the diagram
                        and check whether the quiz and expected output agree. For Python examples, we also check what the editor prints.
                    </p>
                    <h3 className="text-xl font-bold">Report a correction</h3>
                    <p className="leading-relaxed text-slate-300">
                        Share the lesson URL, the step that confused you and what you expected to happen.
                        For a programming example, include the smallest snippet that reproduces the problem.
                        Reports are public, so please leave out personal details.
                    </p>
                    <a className="inline-block font-semibold text-emerald-300 underline" href="https://github.com/lokesh267272/studytheskill/issues">
                        Open the public issue tracker on GitHub
                    </a>
                    <div className="pt-6">
                        <Link href="/" className="inline-flex items-center gap-2 px-8 py-4 bg-[#04AA6D] hover:bg-[#028A58] text-white font-bold rounded-xl shadow-[0_0_20px_rgba(4,170,109,0.3)] hover:shadow-[0_0_30px_rgba(4,170,109,0.5)] transition-all transform hover:-translate-y-1">
                            Start Learning Now <ArrowLeft className="rotate-180" size={20} />
                        </Link>
                    </div>
                </section>
            </main>
        </div>
    );
}
