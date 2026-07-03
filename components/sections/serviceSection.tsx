"use client";

import { motion } from "motion/react";
import {
    BrainCircuit,
    ShieldCheck,
    Store,
    ClipboardList,
    BarChart3,
} from "lucide-react";
import { MessageSquareText, ArrowRight } from "lucide-react";

const features = [
    {
        icon: BrainCircuit,
        title: "AI Chief of Staff",
        description:
            "Plan events, schedule meetings, draft contracts, assign tasks, and coordinate projects with your AI assistant.",
    },
    {
        icon: ShieldCheck,
        title: "Secure Escrow",
        description:
            "Milestone payments, protected wallets, dispute resolution, and secure releases for every transaction.",
    },
    {
        icon: Store,
        title: "Marketplace & Booking",
        description:
            "Find verified artists, DJs, venues, caterers, decorators, and service providers from one trusted marketplace.",
    },
    {
        icon: ClipboardList,
        title: "Project Management",
        description:
            "Organize every event with task tracking, team collaboration, timelines, and centralized communication.",
    },
    {
        icon: BarChart3,
        title: "Business Intelligence",
        description:
            "Monitor bookings, revenue, expenses, and performance with AI-powered analytics and insights.",
    },
    {
        icon: MessageSquareText,
        title: "Communication & Contracts",
        description:
            "Chat, negotiate, generate contracts, and keep every stakeholder aligned from planning to execution.",
    },
];

export default function ServicesSection() {
    return (
        <section className="relative overflow-hidden py-28" style={{
            backgroundImage: `url('/vayro-meshGradient-547.svg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        }}>

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
                <motion.div initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center mb-20"
                >
                    <span className="inline-flex items-center rounded-full bg-primary/10 border border-primary/20 px-5 py-2 text-sm font-semibold text-primary">
                        Why Choose T.O.S.E
                    </span>

                    <h2
                        className="mt-6 text-3xl lg:text-4xl font-black leading-tight text-text-white"
                        style={{
                            fontFamily: "var(--font-bebas), sans-serif",
                            letterSpacing: "1px",
                        }}
                    >
                        Everything You Need To Run
                        <span className="text-brand-gradient">
                            Your Entertainment Business
                        </span>
                    </h2>

                    <p className="mt-6 max-w-2xl mx-auto text-sm leading-relaxed text-text-secondary">
                        T.O.S.E brings bookings, payments, project management, and AI-powered operations together in one trusted platform.
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.12,
                                }}
                                viewport={{ once: true }}
                                whileHover={{ y: -10 }}
                                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_25px_70px_rgba(108,59,203,.18)]"
                            >
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent" />

                                <div className="relative z-10">
                                    <div className="mb-6 flex h-12 w-16 items-center justify-center rounded-2xl shadow-[0_15px_40px_rgba(108,59,203,.35)]">
                                        <Icon className="h-8 w-8 text-primary" />
                                    </div>

                                    <h3 className="mb-4 text-lg font-semibold text-primary">
                                        {feature.title}
                                    </h3>

                                    <p className="text-text-secondary text-xs leading-7">
                                        {feature.description}
                                    </p>

                                    <button className="mt-8 inline-flex items-center gap-2 font-medium text-primary text-xs transition-all group-hover:gap-3">
                                        Learn More
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* CTA Button - Centered below cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    viewport={{ once: true }}
                    className="flex justify-end mt-16"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="rounded-xl bg-gradient-to-r from-primary to-secondary px-10 py-4 text-base font-semibold text-white transition-all duration-300 hover:shadow-[0_0_50px_rgba(108,59,203,0.4)]"
                    >
                        Get Started With T.O.S.E
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}