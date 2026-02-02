import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
    Smile,
    Cpu,
    Languages,
    GraduationCap,
    Headset,
    Wifi,
    Sparkles,
    Rocket,
    Loader2
} from "lucide-react";
import { roadmapApi } from "@/lib/api";

const iconMap: Record<string, any> = {
    "smile": Smile,
    "cpu": Cpu,
    "languages": Languages,
    "graduation-cap": GraduationCap,
    "headset": Headset,
    "wifi": Wifi,
};

const colorMap: Record<number, string> = {
    0: "bg-[#142752]",
    1: "bg-[#29A36A]",
    2: "bg-[#F4A825]",
    3: "bg-[#142752]",
    4: "bg-[#29A36A]",
    5: "bg-[#F4A825]",
};

interface RoadmapItem {
    icon: string;
    title: string;
    description: string;
    status: string;
    progress: number;
}

const FutureTechSection = () => {
    const [techData, setTechData] = useState<RoadmapItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRoadmap = async () => {
            try {
                const response = await roadmapApi.getRoadmap();
                if (response.data) {
                    setTechData(response.data);
                }
            } catch (error) {
                console.error("Failed to fetch roadmap:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRoadmap();
    }, []);

    if (loading) {
        return (
            <div className="py-24 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <section id="technology" className="py-24 bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 uppercase tracking-wider">
                        <Rocket className="w-4 h-4" />
                        Future Roadmap
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                        Technology Expansion Plan
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        Cutting-edge features in development to make teacher evaluation
                        more comprehensive, fair, and impactful.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {techData.map((tech, index) => {
                        const Icon = iconMap[tech.icon] || Sparkles;
                        const colorClass = colorMap[index % 6];
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="h-full group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
                                    <CardContent className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className={`w-14 h-14 rounded-2xl ${colorClass}/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                                                <Icon className={`w-7 h-7 ${colorClass.replace('bg-', 'text-')} group-hover:text-primary transition-colors`} />
                                            </div>
                                            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${tech.status === 'In Development'
                                                    ? 'bg-blue-100 text-blue-700'
                                                    : tech.status === 'Planned'
                                                        ? 'bg-amber-100 text-amber-700'
                                                        : 'bg-muted text-muted-foreground'
                                                }`}>
                                                {tech.status}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold font-display text-foreground mb-2">
                                            {tech.title}
                                        </h3>
                                        <p className="text-muted-foreground mb-6 line-clamp-2">
                                            {tech.description}
                                        </p>

                                        {/* Progress Bar */}
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground font-medium">Progress</span>
                                                <span className="font-semibold text-foreground">{tech.progress}%</span>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${tech.progress}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                                                    className={`h-full ${colorClass} rounded-full`}
                                                />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16 text-center"
                >
                    <div className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full hover:scale-105 transition-transform cursor-pointer shadow-lg shadow-primary/20">
                        <Sparkles className="w-5 h-5 text-amber-400 fill-amber-400" />
                        <span className="font-bold">
                            Join our beta program to access upcoming features early
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FutureTechSection;
