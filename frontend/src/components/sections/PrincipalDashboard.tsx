import { useState, useEffect } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import PerformanceChart from "@/components/dashboard/PerformanceChart";
import {
    Users,
    BarChart3,
    FileText,
    Award,
    ShieldAlert,
    TrendingUp,
    TrendingDown,
    Download,
    Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { principalApi } from "@/lib/api";
import { motion } from "framer-motion";

const PrincipalDashboard = ({ userId }: { userId: string }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [analytics, setAnalytics] = useState<any>(null);
    const [rankings, setRankings] = useState<any[]>([]);
    const [bias, setBias] = useState<any>(null);
    const [reports, setReports] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [analyticsRes, rankingsRes, biasRes, reportsRes] = await Promise.all([
                    principalApi.getOverview(userId),
                    principalApi.getRankings(userId),
                    principalApi.getBiasDetection(userId),
                    principalApi.getReports(userId)
                ]);

                if (Array.isArray(rankingsRes.data)) setRankings(rankingsRes.data);
                if (analyticsRes.data) setAnalytics(analyticsRes.data);
                if (biasRes.data) setBias(biasRes.data);
                if (Array.isArray(reportsRes.data)) setReports(reportsRes.data);
            } catch (error) {
                console.error("Error fetching principal data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId]);

    const handleLogout = () => {
        window.location.href = '/';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        );
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Quick Stats */}
                        <div className="grid md:grid-cols-4 gap-6">
                            {analytics && (
                                <>
                                    <StatCard title="Total Students" value={analytics.total_students} icon={Users} color="primary" delay={0} />
                                    <StatCard title="Total Teachers" value={analytics.total_teachers} icon={Users} color="secondary" delay={0.1} />
                                    <StatCard title="Avg Attendance" value={analytics.average_attendance + "%"} icon={BarChart3} color="primary" delay={0.2} />
                                    <StatCard title="Overall Score" value={analytics.overall_performance} icon={Award} color="amber" delay={0.3} />
                                </>
                            )}
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Performance Rankings */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white">
                                    <CardHeader className="p-8 pb-4">
                                        <CardTitle className="flex items-center gap-3 text-2xl font-black text-[#142752]">
                                            <Award className="w-7 h-7 text-[#F4A825]" />
                                            Teacher Rankings
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0">
                                        <div className="divide-y divide-slate-50">
                                            {rankings.map((teacher, index) => (
                                                <div key={index} className="flex items-center justify-between p-6 hover:bg-slate-50 transition-colors">
                                                    <div className="flex items-center gap-6">
                                                        <span className="text-3xl font-black text-slate-200 w-12 text-center">#{teacher.rank}</span>
                                                        <div>
                                                            <p className="font-black text-[#142752] text-lg">{teacher.teacher_name}</p>
                                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{teacher.subject}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-6">
                                                        <div className="text-right">
                                                            <p className="text-2xl font-black text-[#142752]">{teacher.score}</p>
                                                            <div className="flex items-center justify-end">
                                                                {teacher.change > 0 ? (
                                                                    <span className="text-[#29A36A] font-black text-xs flex items-center"><TrendingUp className="w-3 h-3 mr-1" />+{teacher.change}</span>
                                                                ) : teacher.change < 0 ? (
                                                                    <span className="text-[#F4A825] font-black text-xs flex items-center"><TrendingDown className="w-3 h-3 mr-1" />{teacher.change}</span>
                                                                ) : (
                                                                    <span className="text-slate-300 font-black text-xs">0</span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            {/* Bias Detection */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white h-full">
                                    <CardHeader className="p-8 pb-4">
                                        <CardTitle className="flex items-center gap-3 text-2xl font-black text-[#142752]">
                                            <ShieldAlert className="w-7 h-7 text-[#F4A825]" />
                                            Bias & Fairness
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-8 pt-4">
                                        {bias && (
                                            <div className="space-y-8">
                                                <div className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl">
                                                    <span className="text-lg font-black text-[#142752]">Overall Fairness</span>
                                                    <span className="text-5xl font-black text-[#29A36A] tracking-tighter">{bias.overall_fairness_score}%</span>
                                                </div>

                                                <div className="space-y-6">
                                                    {bias.metrics.map((metric: any, i: number) => (
                                                        <div key={i} className="space-y-2">
                                                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                                                <span className="text-slate-400">{metric.category}</span>
                                                                <span className={metric.status === 'Warning' ? 'text-[#F4A825]' : 'text-[#29A36A]'}>
                                                                    {metric.score}% ({metric.status})
                                                                </span>
                                                            </div>
                                                            <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden shadow-inner">
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${metric.score}%` }}
                                                                    className={`h-full ${metric.status === 'Warning' ? 'bg-[#F4A825]' : 'bg-[#29A36A]'}`}
                                                                />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>
                    </div>
                );
            case 'resources':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white px-8">
                            <CardHeader className="p-8 flex flex-row items-center justify-between">
                                <CardTitle className="flex items-center gap-3 text-2xl font-black text-[#142752]">
                                    <FileText className="w-7 h-7 text-primary" />
                                    School-wide Reports
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 pt-0">
                                <div className="grid md:grid-cols-2 gap-6">
                                    {reports.map((report, index) => (
                                        <div key={index} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl hover:shadow-xl transition-all group">
                                            <div className="flex items-center gap-6">
                                                <div className="p-4 bg-white rounded-2xl group-hover:scale-110 transition-transform shadow-sm">
                                                    <FileText className="w-8 h-8 text-primary" />
                                                </div>
                                                <div>
                                                    <p className="font-black text-[#142752] text-lg">{report.name}</p>
                                                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{report.date} • {report.type}</p>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl text-slate-200 group-hover:text-primary group-hover:bg-white">
                                                <Download className="w-6 h-6" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                );
            case 'feedback':
                return (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <PerformanceChart type="line" title="Performance Trends" data={analytics?.monthly_performance?.map((v: number, i: number) => ({ month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i], clarity: v, engagement: v - 5 }))} />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <DashboardLayout
            role="principal"
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onLogout={handleLogout}
        >
            {renderContent()}
        </DashboardLayout>
    );
};

export default PrincipalDashboard;
