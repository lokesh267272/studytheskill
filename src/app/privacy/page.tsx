'use client';

import React from 'react';
import Link from 'next/link';
import { Code, ArrowLeft, Shield, FileText, Lock } from 'lucide-react';

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-[#0b1a2b] text-slate-300 selection:bg-[#04AA6D] selection:text-white pb-20">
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

            <main className="max-w-4xl mx-auto px-6 pt-16 md:pt-20 space-y-12">
                {/* Hero Section */}
                <section className="text-center space-y-6">
                    <div className="inline-flex items-center justify-center p-4 bg-slate-800/50 rounded-2xl mb-2 border border-slate-700/50 shadow-inner">
                        <Shield size={48} className="text-[#04AA6D]" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white px-2 tracking-tight">
                        Privacy Policy & Terms
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        We believe in keeping things simple. We don't collect your data, and our educational content is free for everyone to use.
                    </p>
                </section>

                {/* TLDR Section (Moved up for better visibility and uniform look) */}
                <section className="bg-gradient-to-br from-[#047857]/20 to-transparent border border-[#047857]/30 rounded-3xl p-8 md:p-10 text-center">
                    <h2 className="text-2xl font-bold text-white mb-6">In a Nutshell (TL;DR)</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 bg-slate-900/40 p-4 rounded-xl border border-slate-700/50 text-left">
                            <div className="min-w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold shrink-0">✓</div>
                            <p className="text-sm text-slate-300 font-medium">We don't collect your personal information.</p>
                        </div>
                        <div className="flex items-center gap-3 bg-slate-900/40 p-4 rounded-xl border border-slate-700/50 text-left">
                            <div className="min-w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold shrink-0">✓</div>
                            <p className="text-sm text-slate-300 font-medium">No accounts, no logins required.</p>
                        </div>
                        <div className="flex items-center gap-3 bg-slate-900/40 p-4 rounded-xl border border-slate-700/50 text-left">
                            <div className="min-w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold shrink-0">✓</div>
                            <p className="text-sm text-slate-300 font-medium">No intrusive ad trackers.</p>
                        </div>
                        <div className="flex items-center gap-3 bg-slate-900/40 p-4 rounded-xl border border-slate-700/50 text-left">
                            <div className="min-w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold shrink-0">✓</div>
                            <p className="text-sm text-slate-300 font-medium">Completely free to use for personal education.</p>
                        </div>
                    </div>
                </section>

                <div className="space-y-8">
                    {/* Privacy Policy Card */}
                    <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 p-8 md:p-10 rounded-3xl shadow-lg">
                        <div className="flex items-center gap-4 border-b border-slate-700 pb-6 mb-8">
                            <div className="p-3 bg-blue-500/20 rounded-xl border border-blue-500/30">
                                <Lock className="text-blue-400" size={28} />
                            </div>
                            <h2 className="text-3xl font-bold text-white tracking-tight">Privacy Policy</h2>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
                                    <span className="text-[#04AA6D]">1.</span> Data Collection
                                </h3>
                                <p className="text-slate-400 leading-relaxed pl-6 border-l-2 border-slate-700/50">
                                    At StudyTheSkill, your privacy is our priority. <strong className="text-white">We do not ask for, collect, or store any personal data.</strong> You don't need to create an account, provide an email address, or log in to use our platform.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
                                    <span className="text-[#04AA6D]">2.</span> Cookies and Tracking
                                </h3>
                                <p className="text-slate-400 leading-relaxed pl-6 border-l-2 border-slate-700/50">
                                    We do not use tracking cookies or targeted advertising. Any local storage used by the website is strictly for functional purposes (like saving your progress locally on your own device, or remembering UI preferences like dark mode). This data never leaves your browser.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
                                    <span className="text-[#04AA6D]">3.</span> Third-Party Services
                                </h3>
                                <p className="text-slate-400 leading-relaxed pl-6 border-l-2 border-slate-700/50">
                                    We may use standard web hosting analytics to monitor server health and track overall traffic and performance. These tools collect anonymous, aggregated data (like page views) but do not identify individual users.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Terms of Use Card */}
                    <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 p-8 md:p-10 rounded-3xl shadow-lg">
                        <div className="flex items-center gap-4 border-b border-slate-700 pb-6 mb-8">
                            <div className="p-3 bg-amber-500/20 rounded-xl border border-amber-500/30">
                                <FileText className="text-amber-400" size={28} />
                            </div>
                            <h2 className="text-3xl font-bold text-white tracking-tight">Terms of Use</h2>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
                                    <span className="text-amber-500">1.</span> Educational Purpose
                                </h3>
                                <p className="text-slate-400 leading-relaxed pl-6 border-l-2 border-slate-700/50">
                                    StudyTheSkill is built strictly for educational purposes. We strive to provide accurate and helpful information across our courses (DBMS, DSA, Python), but the content is provided "as is," without any warranties of any kind.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
                                    <span className="text-amber-500">2.</span> Content Ownership & Usage
                                </h3>
                                <p className="text-slate-400 leading-relaxed pl-6 border-l-2 border-slate-700/50">
                                    All text, visual animations, and structure on this platform are created for StudyTheSkill. You are welcome to use our platform for your personal learning. However, you may not scrape, copy, or redistribute our animations and content for commercial purposes without explicit permission.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
                                    <span className="text-amber-500">3.</span> No Warranties
                                </h3>
                                <p className="text-slate-400 leading-relaxed pl-6 border-l-2 border-slate-700/50">
                                    We are not liable for any consequences—academic or otherwise—resulting from the use of our platform. While we design everything to help you ace your exams and understand concepts deeply, your academic success relies on your own efforts.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center pt-8 border-t border-slate-800">
                    <p className="text-sm font-medium text-slate-500 bg-slate-900/50 inline-block px-4 py-2 rounded-full border border-slate-800">
                        Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </p>
                </div>
            </main>
        </div>
    );
}
