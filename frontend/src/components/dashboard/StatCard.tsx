import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    color: "primary" | "secondary" | "amber";
    delay?: number;
}

const StatCard = ({ title, value, icon: Icon, color, delay = 0 }: StatCardProps) => {
    const colorMap = {
        primary: "bg-blue-50 text-blue-600 border-blue-100",
        secondary: "bg-green-50 text-green-600 border-green-100",
        amber: "bg-amber-50 text-amber-600 border-amber-100",
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
        >
            <Card className="border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[32px] overflow-hidden group">
                <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                        <div className={`p-4 rounded-2xl group-hover:scale-110 transition-transform duration-500 ${colorMap[color]}`}>
                            <Icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{title}</p>
                            <h3 className="text-3xl font-black text-[#142752] tracking-tighter mt-1">{value}</h3>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default StatCard;
