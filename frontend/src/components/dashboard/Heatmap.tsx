import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

interface HeatmapProps {
    type: 'engagement' | 'sentiment';
    title: string;
    delay?: number;
}

const Heatmap = ({ type, title, delay = 0 }: HeatmapProps) => {
    const hours = Array.from({ length: 12 }, (_, i) => `${i + 9} AM`);
    const sessions = ["Mon", "Tue", "Wed", "Thu", "Fri"];

    const getColor = (val: number) => {
        if (type === 'engagement') {
            if (val > 80) return 'bg-[#142752]';
            if (val > 50) return 'bg-[#263D73]';
            if (val > 30) return 'bg-[#50669B]';
            return 'bg-slate-100';
        } else {
            if (val > 80) return 'bg-[#29A36A]';
            if (val > 50) return 'bg-[#40C488]';
            if (val > 30) return 'bg-[#89E0B8]';
            return 'bg-slate-100';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
        >
            <Card className="border-none shadow-xl rounded-[40px] overflow-hidden bg-white">
                <CardHeader>
                    <CardTitle className="text-xl font-black text-[#142752]">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex gap-2 text-[10px] font-black text-slate-400 overflow-x-auto pb-2">
                            <div className="w-12 flex-shrink-0"></div>
                            {hours.map(h => <div key={h} className="w-8 text-center">{h}</div>)}
                        </div>
                        {sessions.map(s => (
                            <div key={s} className="flex gap-2 items-center">
                                <div className="w-12 text-[10px] font-black text-[#142752] uppercase tracking-wider">{s}</div>
                                {hours.map((_, i) => {
                                    const val = Math.random() * 100;
                                    return (
                                        <div
                                            key={i}
                                            className={`w-8 h-8 rounded-lg ${getColor(val)} transition-all hover:scale-110 cursor-help`}
                                            title={`${val.toFixed(0)}%`}
                                        />
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-4 mt-8">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Intensity:</span>
                        <div className="flex gap-1">
                            {[20, 40, 60, 90].map(v => (
                                <div key={v} className={`w-4 h-4 rounded ${getColor(v)}`} />
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default Heatmap;
