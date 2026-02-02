import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Clock, MessageSquare, Brain } from "lucide-react";

interface Metric {
    label: string;
    value: number;
    color: string;
}

interface Detail {
    label: string;
    value: string;
    icon_type: 'clock' | 'message' | 'brain';
}

interface ScorecardProps {
    teacher?: {
        name: string;
        class: string;
        duration: string;
    };
    metrics?: Metric[];
    details?: Detail[];
    delay?: number;
}

const iconMap = {
    clock: Clock,
    message: MessageSquare,
    brain: Brain
};

const TeacherScorecard = ({ teacher, metrics, details, delay = 0 }: ScorecardProps) => {
    const defaultMetrics: Metric[] = [
        { label: 'Expression Score', value: 82, color: 'bg-[#142752]' },
        { label: 'Posture Score', value: 74, color: 'bg-[#29A36A]' },
        { label: 'Clarity', value: 88, color: '#F4A825' },
        { label: 'Engagement Rate', value: 65, color: 'bg-[#142752]' },
        { label: 'Vocabulary Level', value: 85, color: 'bg-[#29A36A]' },
        { label: 'Sentiment Positivity', value: 76, color: '#F4A825' },
    ];

    const defaultDetails: Detail[] = [
        { label: 'Tone Quality', value: 'Confident', icon_type: 'message' },
        { label: 'Silence Gaps', value: 'Medium', icon_type: 'clock' },
        { label: 'Interaction Moments', value: '42', icon_type: 'brain' },
    ];

    const displayMetrics = metrics || defaultMetrics;
    const displayDetails = details || defaultDetails;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
        >
            <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white h-full">
                <CardHeader className="bg-[#142752]/5 border-b border-slate-100 p-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl font-black text-[#142752] mb-1">
                                Evaluation Scorecard
                            </CardTitle>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                                {teacher?.class || 'N/A'} • {teacher?.duration || 'N/A'}
                            </p>
                        </div>
                        <div className="bg-[#142752] text-white px-6 py-2 rounded-2xl font-black text-xl">
                            88
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                    <div className="grid grid-cols-2 gap-6">
                        {displayMetrics.map((m, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-tighter">
                                    <span>{m.label}</span>
                                    <span className="text-[#142752]">{m.value}%</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${m.value}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                        className={`h-full ${m.color.startsWith('#') ? '' : m.color} rounded-full`}
                                        style={m.color.startsWith('#') ? { backgroundColor: m.color } : {}}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-4">
                        {displayDetails.map((d, i) => {
                            const Icon = iconMap[d.icon_type] || Brain;
                            return (
                                <div key={i} className="bg-slate-50 p-4 rounded-3xl text-center">
                                    <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm">
                                        <Icon className="w-5 h-5 text-[#142752]" />
                                    </div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{d.label}</p>
                                    <p className="text-sm font-black text-[#142752]">{d.value}</p>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default TeacherScorecard;
