import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

interface ChartProps {
    type: 'line' | 'bar';
    title: string;
    data?: any[];
    delay?: number;
}

const PerformanceChart = ({ type, title, data, delay = 0 }: ChartProps) => {
    // Default mock data if none provided
    const defaultLineData = [
        { month: 'Jan', clarity: 75, engagement: 68 },
        { month: 'Feb', clarity: 78, engagement: 72 },
        { month: 'Mar', clarity: 82, engagement: 78 },
        { month: 'Apr', clarity: 80, engagement: 75 },
        { month: 'May', clarity: 85, engagement: 82 },
        { month: 'Jun', clarity: 88, engagement: 85 },
    ];

    const defaultBarData = [
        { name: 'Clarity', value: 87 },
        { name: 'Engagement', value: 82 },
        { name: 'Posture', value: 78 },
        { name: 'Tone', value: 85 },
        { name: 'Content', value: 90 },
    ];

    const chartData = data || (type === 'line' ? defaultLineData : defaultBarData);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
        >
            <Card className="border-none shadow-xl rounded-[40px] overflow-hidden bg-white">
                <CardHeader className="pb-2">
                    <CardTitle className="text-xl font-black text-[#142752]">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            {type === 'line' ? (
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis
                                        dataKey="month"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 700 }}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 700 }}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="clarity"
                                        stroke="#142752"
                                        strokeWidth={4}
                                        dot={{ r: 6, fill: '#142752' }}
                                        activeDot={{ r: 8, strokeWidth: 0 }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="engagement"
                                        stroke="#29A36A"
                                        strokeWidth={4}
                                        dot={{ r: 6, fill: '#29A36A' }}
                                        activeDot={{ r: 8, strokeWidth: 0 }}
                                    />
                                </LineChart>
                            ) : (
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 700 }}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 700 }}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                                    />
                                    <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                                        {chartData.map((_entry: any, index: number) => (
                                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#142752' : '#29A36A'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            )}
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default PerformanceChart;
