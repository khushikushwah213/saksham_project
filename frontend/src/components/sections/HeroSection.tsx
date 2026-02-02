import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles } from "lucide-react";

interface HeroSectionProps {
    onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
    return (
        <section className="relative min-h-screen gradient-hero overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-10 w-72 h-72 bg-cream rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green/20 rounded-full blur-3xl" />
            </div>

            {/* Grid Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--cream)) 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="container relative mx-auto px-4 pt-32 pb-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-white"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
                        >
                            <Sparkles className="w-4 h-4 text-[#F4A825]" />
                            <span className="text-sm font-semibold tracking-wide uppercase">AI-Powered Education Platform</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-[1.1] tracking-tight"
                        >
                            Saksham
                            <span className="block text-[#29A36A]">Grameen</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl md:text-2xl text-white/80 mb-10 leading-relaxed max-w-xl font-medium"
                        >
                            Empowering rural education with transparent, fair, and
                            <span className="text-[#F4A825] font-bold"> AI-driven </span>
                            teacher performance evaluation.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Button
                                variant="hero"
                                size="lg"
                                onClick={onGetStarted}
                                className="group"
                            >
                                Get Started
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button
                                variant="glass"
                                size="lg"
                                className="bg-cream/10 border-cream/30 text-cream hover:bg-cream/20"
                            >
                                <Play className="w-5 h-5" />
                                Watch Demo
                            </Button>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-cream/20"
                        >
                            {[
                                { value: "500+", label: "Schools" },
                                { value: "10K+", label: "Teachers" },
                                { value: "98%", label: "Accuracy" },
                            ].map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-3xl md:text-4xl font-bold font-display text-amber">{stat.value}</div>
                                    <div className="text-sm text-cream/60 mt-1">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Content - Illustration */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative">
                            {/* Main Dashboard Preview */}
                            <div className="bg-card/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-cream/10">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-destructive" />
                                    <div className="w-3 h-3 rounded-full bg-amber" />
                                    <div className="w-3 h-3 rounded-full bg-secondary" />
                                </div>

                                {/* Mock Dashboard */}
                                <div className="space-y-4">
                                    <div className="h-8 bg-muted rounded-lg w-3/4" />
                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="h-20 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl flex items-center justify-center">
                                            <span className="text-2xl font-bold text-primary">87%</span>
                                        </div>
                                        <div className="h-20 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-xl flex items-center justify-center">
                                            <span className="text-2xl font-bold text-secondary">92%</span>
                                        </div>
                                        <div className="h-20 bg-gradient-to-br from-amber/20 to-amber/5 rounded-xl flex items-center justify-center">
                                            <span className="text-2xl font-bold text-amber">78%</span>
                                        </div>
                                    </div>
                                    <div className="h-32 bg-muted rounded-xl p-4">
                                        <div className="flex justify-between h-full items-end">
                                            {[65, 80, 55, 90, 75, 85, 70].map((h, i) => (
                                                <div
                                                    key={i}
                                                    className="w-6 bg-gradient-to-t from-secondary to-green-light rounded-t"
                                                    style={{ height: `${h}%` }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Cards */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-8 -right-8 bg-card rounded-2xl shadow-lg p-4 border"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                                        <span className="text-secondary text-lg">✓</span>
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold">Analysis Complete</div>
                                        <div className="text-xs text-muted-foreground">Teacher: Ms. Aditi</div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -bottom-4 -left-8 bg-card rounded-2xl shadow-lg p-4 border"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-amber/20 flex items-center justify-center">
                                        <span className="text-amber text-lg">📊</span>
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold">Engagement: 85%</div>
                                        <div className="text-xs text-muted-foreground">Above average</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-6 h-10 rounded-full border-2 border-cream/40 flex justify-center pt-2"
                >
                    <div className="w-1.5 h-3 bg-cream/60 rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default HeroSection;
