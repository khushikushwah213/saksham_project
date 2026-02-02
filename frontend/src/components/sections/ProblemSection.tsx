import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, FileX, UserX, TrendingDown, Scale, Eye } from "lucide-react";

const problems = [
    {
        icon: FileX,
        title: "Exam-Centric Evaluation",
        description: "Over-reliance on student test scores that don't reflect true teaching quality",
        color: "text-rose-500",
        bgColor: "bg-rose-50",
    },
    {
        icon: UserX,
        title: "Subjective Assessment",
        description: "Biased observations from administrators with limited classroom time",
        color: "text-amber-500",
        bgColor: "bg-amber-50",
    },
    {
        icon: TrendingDown,
        title: "Missing Key Metrics",
        description: "No measurement of engagement, clarity, adaptability, or communication",
        color: "text-[#142752]",
        bgColor: "bg-blue-50",
    },
    {
        icon: Scale,
        title: "Unfair Comparisons",
        description: "Teachers ranked without considering context, resources, or student demographics",
        color: "text-[#29A36A]",
        bgColor: "bg-green-50",
    },
    {
        icon: Eye,
        title: "Lack of Transparency",
        description: "Evaluation criteria often unclear, leaving teachers without actionable feedback",
        color: "text-rose-500",
        bgColor: "bg-rose-50",
    },
    {
        icon: AlertTriangle,
        title: "Cultural Insensitivity",
        description: "One-size-fits-all approach ignoring diverse pedagogical styles",
        color: "text-amber-500",
        bgColor: "bg-amber-50",
    },
];

const ProblemSection = () => {
    return (
        <section id="problem" className="py-32 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-50 text-rose-500 text-sm font-bold uppercase tracking-widest mb-6 border border-rose-100">
                        <AlertTriangle className="w-4 h-4" />
                        The Challenge
                    </span>
                    <h2 className="text-4xl md:text-6xl font-extrabold text-[#142752] mb-8 tracking-tight font-sans">
                        The Teacher Evaluation Gap
                    </h2>
                    <p className="text-xl text-[#64748b] max-w-3xl mx-auto font-medium leading-relaxed">
                        Current evaluation systems in rural India are often incomplete, biased, and fail
                        to capture the true essence of effective and inspirational teaching.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {problems.map((problem, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="h-full border-none shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 rounded-[32px] bg-white group border border-slate-50">
                                <CardContent className="p-8">
                                    <div className={`w-16 h-16 rounded-2xl ${problem.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                                        <problem.icon className={`w-8 h-8 ${problem.color}`} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#142752] mb-4">
                                        {problem.title}
                                    </h3>
                                    <p className="text-[#64748b] font-medium leading-relaxed">
                                        {problem.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-gradient-to-br from-[#142752] via-[#263D73] to-[#142752] rounded-[48px] p-12 md:p-20 shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#29A36A] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center relative z-10">
                        {[
                            { value: "70%", label: "Schools lack proper evaluation systems" },
                            { value: "85%", label: "Teachers want better feedback" },
                            { value: "60%", label: "Evaluations are exam-score based" },
                            { value: "45%", label: "Feel evaluation is unfair" },
                        ].map((stat, index) => (
                            <div key={index} className="text-white">
                                <div className="text-4xl md:text-6xl font-black mb-3 tracking-tighter text-[#F4A825]">{stat.value}</div>
                                <div className="text-xs md:text-sm font-bold text-white/60 tracking-widest uppercase">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProblemSection;
