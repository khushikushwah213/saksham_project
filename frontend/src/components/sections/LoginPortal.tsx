import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, BookOpen, ArrowRight, Shield, Lock } from "lucide-react";

interface LoginPortalProps {
    onSelectRole: (role: 'principal' | 'teacher' | 'student') => void;
}

const roles = [
    {
        id: 'principal' as const,
        icon: GraduationCap,
        title: "Principal",
        description: "View all teacher performance scores, analytics, rankings, and download comprehensive reports",
        features: ["All teacher analytics", "School-wide reports", "Performance rankings", "Bias detection"],
        variant: "principal" as const,
        gradient: "from-[#142752] to-[#263D73]",
        iconBg: "bg-[#142752]/10",
        iconColor: "text-[#142752]",
    },
    {
        id: 'teacher' as const,
        icon: Users,
        title: "Teacher",
        description: "Upload teaching videos, view personal analytics, get AI-powered improvement tips",
        features: ["Personal analytics", "AI feedback", "Improvement tracking", "Training modules"],
        variant: "teacher" as const,
        gradient: "from-[#29A36A] to-[#263D73]",
        iconBg: "bg-[#29A36A]/10",
        iconColor: "text-[#29A36A]",
    },
    {
        id: 'student' as const,
        icon: BookOpen,
        title: "Student",
        description: "Provide anonymous feedback, access learning resources, and view topic videos",
        features: ["Anonymous feedback", "Learning resources", "Topic videos", "Notes download"],
        variant: "student" as const,
        gradient: "from-[#F4A825] to-[#263D73]",
        iconBg: "bg-[#F4A825]/10",
        iconColor: "text-[#F4A825]",
    },
];

const LoginPortal = ({ onSelectRole }: LoginPortalProps) => {
    return (
        <section id="login-portal" className="py-24 gradient-hero relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 right-20 w-72 h-72 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#29A36A] rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold mb-6">
                        <Lock className="w-4 h-4" />
                        Secure Access Portal
                    </span>
                    <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
                        Select Your Role
                    </h2>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
                        Choose your professional role to access personalized dashboards and features
                        designed specifically for your institutional needs.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {roles.map((role, index) => (
                        <motion.div
                            key={role.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="group"
                        >
                            <div className="glass-card rounded-[24px] p-10 h-full flex flex-col hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer group-hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)]">
                                <div className={`w-20 h-20 rounded-[20px] ${role.iconBg} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                                    <role.icon className={`w-10 h-10 ${role.iconColor}`} />
                                </div>

                                <h3 className="text-2xl font-bold text-[#142752] mb-4">
                                    {role.title}
                                </h3>
                                <p className="text-[#64748b] mb-8 flex-grow leading-relaxed">
                                    {role.description}
                                </p>

                                <div className="space-y-3 mb-10">
                                    {role.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm font-medium text-[#475569]">
                                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${role.gradient}`} />
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <Button
                                    variant={role.variant}
                                    size="lg"
                                    className="w-full h-14 rounded-xl text-lg font-semibold group/btn"
                                    onClick={() => onSelectRole(role.id)}
                                >
                                    Enter as {role.title}
                                    <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Security Note */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-20 text-center"
                >
                    <div className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10">
                        <Shield className="w-5 h-5 text-white/40" />
                        <p className="text-white/60 text-sm font-medium">
                            End-to-end encrypted. All individual data remains anonymous and protected.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default LoginPortal;
