import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
    Video,
    Mic,
    BarChart3,
    Brain,
    MessageSquare,
    Shield,
    TrendingUp,
    Users,
    CheckCircle2,
    Zap,
    Download,
    BookOpen,
    PlayCircle
} from "lucide-react";

const teacherFunctions = [
    {
        icon: Video,
        title: "Session Analysis",
        description: "Upload teaching videos for automated AI evaluation of posture and movement.",
        iconColor: "text-[#142752]",
        bgColor: "bg-[#142752]/5"
    },
    {
        icon: BarChart3,
        title: "Personal Analytics",
        description: "View granular scores on clarity, engagement, and vocabulary improvement.",
        iconColor: "text-[#142752]",
        bgColor: "bg-[#142752]/5"
    },
    {
        icon: Brain,
        title: "AI Growth Roadmap",
        description: "Get personalized training modules based on your specific teaching gaps.",
        iconColor: "text-[#142752]",
        bgColor: "bg-[#142752]/5"
    }
];

const studentFunctions = [
    {
        icon: MessageSquare,
        title: "Anonymous Feedback",
        description: "Provide honest 5-star ratings and comments for your teachers securely.",
        iconColor: "text-[#29A36A]",
        bgColor: "bg-[#29A36A]/5"
    },
    {
        icon: BookOpen,
        title: "Study Archives",
        description: "Access a centralized library of session notes and educational PDFs.",
        iconColor: "text-[#29A36A]",
        bgColor: "bg-[#29A36A]/5"
    },
    {
        icon: PlayCircle,
        title: "Video Lessons",
        description: "Re-watch important topics with curated video lessons for better retention.",
        iconColor: "text-[#29A36A]",
        bgColor: "bg-[#29A36A]/5"
    }
];

const SolutionSection = () => {
    return (
        <section id="solution" className="py-32 bg-white relative overflow-hidden">
            {/* Elegant Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[20%] -left-[5%] w-[40%] h-[40%] bg-[#142752]/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[20%] -right-[5%] w-[40%] h-[40%] bg-[#29A36A]/5 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-24"
                >
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#142752]/5 text-[#142752] text-sm font-bold uppercase tracking-widest mb-6">
                        <Zap className="w-4 h-4 fill-[#142752]/20" />
                        Our Solution
                    </span>
                    <h2 className="text-4xl md:text-6xl font-extrabold text-[#142752] mb-8 tracking-tight">
                        Tailored for Every Stakeholder
                    </h2>
                    <p className="text-xl text-[#64748b] max-w-3xl mx-auto leading-relaxed font-medium">
                        A comprehensive ecosystem designed to empower teachers and engage students
                        through data-driven insights and interactive learning.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Teacher Functions */}
                    <div className="space-y-12">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-1 bg-[#142752] rounded-full" />
                            <h3 className="text-3xl font-black text-[#142752] tracking-tighter uppercase">For Teachers</h3>
                        </div>
                        <div className="grid gap-8">
                            {teacherFunctions.map((fn, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <div className="group flex gap-6 p-8 bg-white border border-slate-100 rounded-[32px] hover:shadow-2xl transition-all duration-500">
                                        <div className={`p-5 rounded-2xl ${fn.bgColor} group-hover:scale-110 transition-transform`}>
                                            <fn.icon className={`w-8 h-8 ${fn.iconColor}`} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-[#142752] mb-2">{fn.title}</h4>
                                            <p className="text-slate-500 font-medium leading-relaxed">{fn.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Student Functions */}
                    <div className="space-y-12">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-1 bg-[#29A36A] rounded-full" />
                            <h3 className="text-3xl font-black text-[#29A36A] tracking-tighter uppercase">For Students</h3>
                        </div>
                        <div className="grid gap-8">
                            {studentFunctions.map((fn, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <div className="group flex gap-6 p-8 bg-white border border-slate-100 rounded-[32px] hover:shadow-2xl transition-all duration-500">
                                        <div className={`p-5 rounded-2xl ${fn.bgColor} group-hover:scale-110 transition-transform`}>
                                            <fn.icon className={`w-8 h-8 ${fn.iconColor}`} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-[#29A36A] mb-2">{fn.title}</h4>
                                            <p className="text-slate-500 font-medium leading-relaxed">{fn.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Benefits Banner */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-32 bg-[#142752] rounded-[48px] p-10 md:p-20 shadow-2xl relative overflow-hidden text-center"
                >
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#29A36A] rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />
                    </div>

                    <div className="relative z-10">
                        <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-10 tracking-tight">
                            Closing the Evaluation Gap
                        </h3>
                        <div className="flex flex-wrap justify-center gap-12">
                            {[
                                { icon: Shield, label: "Unbiased Scoring" },
                                { icon: Users, label: "Community Growth" },
                                { icon: TrendingUp, label: "Academic Success" },
                                { icon: CheckCircle2, label: "Global Standards" }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center gap-4">
                                    <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
                                        <item.icon className="w-8 h-8 text-[#F4A825]" />
                                    </div>
                                    <span className="text-white/80 font-bold uppercase tracking-widest text-xs">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default SolutionSection;
