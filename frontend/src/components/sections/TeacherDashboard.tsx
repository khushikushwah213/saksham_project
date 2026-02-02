import { useState, useEffect } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import PerformanceChart from "@/components/dashboard/PerformanceChart";
import Heatmap from "@/components/dashboard/Heatmap";
import TeacherScorecard from "@/components/dashboard/TeacherScorecard";
import UploadSection from "@/components/dashboard/UploadSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
    TrendingUp,
    Target,
    MessageSquare,
    Lightbulb,
    BookOpen,
    Video,
    CheckCircle2,
    Loader2
} from "lucide-react";
import { teacherApi } from "@/lib/api";

const TeacherDashboard = ({ userId }: { userId: string }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [showAnalysis, setShowAnalysis] = useState(false);
    const [stats, setStats] = useState<any>(null);
    const [analytics, setAnalytics] = useState<any>(null);
    const [scorecard, setScorecard] = useState<any>(null);
    const [training, setTraining] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [statsRes, analyticsRes, scorecardRes, trainingRes] = await Promise.all([
                    teacherApi.getOverview(userId),
                    teacherApi.getPerformance(userId),
                    teacherApi.getScorecard(userId),
                    teacherApi.getTraining(userId)
                ]);

                if (statsRes.data) setStats(statsRes.data);
                if (analyticsRes.data) setAnalytics(analyticsRes.data);
                if (scorecardRes.data) setScorecard(scorecardRes.data);
                if (Array.isArray(trainingRes.data)) setTraining(trainingRes.data);
            } catch (error) {
                console.error("Error fetching teacher data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId]);

    const tips = [
        { icon: MessageSquare, tip: "Your tone was calm and balanced in the last session.", positive: true },
        { icon: Target, tip: "Consider adding more interactive Q&A moments.", positive: false },
        { icon: Lightbulb, tip: "Great use of real-world examples!", positive: true },
        { icon: BookOpen, tip: "Try varying your pace during complex topics.", positive: false },
    ];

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
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <StatCard
                                title="Overall Score"
                                value="85%"
                                icon={TrendingUp}
                                color="secondary"
                                delay={0}
                            />
                            <StatCard
                                title="Clarity Score"
                                value={`${scorecard?.metrics?.find((m: any) => m.label === 'Clarity')?.value || 88}%`}
                                icon={Target}
                                color="primary"
                                delay={0.1}
                            />
                            <StatCard
                                title="Avg Rating"
                                value={`${stats?.average_rating || 4.8}/5`}
                                icon={MessageSquare}
                                color="amber"
                                delay={0.2}
                            />
                            <StatCard
                                title="Classes"
                                value={stats?.classes_taught || 5}
                                icon={Video}
                                color="secondary"
                                delay={0.3}
                            />
                        </div>

                        {/* Performance & Tips */}
                        <div className="grid lg:grid-cols-2 gap-6">
                            <TeacherScorecard
                                teacher={{ name: 'Teacher', class: 'Grade 8 Science', duration: '34 min' }}
                                metrics={scorecard?.metrics}
                                details={scorecard?.details}
                                delay={0.4}
                            />

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Card className="h-full border-none shadow-2xl rounded-[40px] overflow-hidden bg-white">
                                    <CardHeader className="p-8 pb-4">
                                        <CardTitle className="flex items-center gap-2 text-2xl font-black text-[#142752]">
                                            <Lightbulb className="w-6 h-6 text-[#F4A825]" />
                                            AI Improvement Tips
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-8 pt-0">
                                        <div className="space-y-4 mt-4">
                                            {tips.map((item, index) => (
                                                <div
                                                    key={index}
                                                    className={`flex items-start gap-4 p-4 rounded-3xl ${item.positive ? 'bg-green-50/50' : 'bg-amber-50/50'
                                                        } transition-all hover:translate-x-1`}
                                                >
                                                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${item.positive ? 'bg-green-100' : 'bg-amber-100'
                                                        }`}>
                                                        <item.icon className={`w-5 h-5 ${item.positive ? 'text-[#29A36A]' : 'text-[#F4A825]'
                                                            }`} />
                                                    </div>
                                                    <p className="text-sm font-bold text-[#142752] leading-relaxed pt-2">{item.tip}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>

                        {/* Charts */}
                        <div className="grid lg:grid-cols-2 gap-6">
                            <PerformanceChart
                                type="line"
                                title="My Performance Trend"
                                data={analytics?.line_data}
                                delay={0.6}
                            />
                            <Heatmap type="engagement" title="My Engagement Patterns" delay={0.7} />
                        </div>
                    </div>
                );

            case 'upload':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <UploadSection userId={userId} onAnalysisComplete={() => setShowAnalysis(true)} />
                        {showAnalysis && (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-8"
                            >
                                <TeacherScorecard
                                    teacher={{ name: 'Teacher', class: 'Grade 8 Science', duration: '34 min' }}
                                    metrics={scorecard?.metrics}
                                    details={scorecard?.details}
                                />
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <PerformanceChart
                                        type="bar"
                                        title="Analysis Results"
                                        data={analytics?.bar_data}
                                    />
                                    <Heatmap type="sentiment" title="Sentiment Analysis" />
                                </div>
                            </motion.div>
                        )}
                    </div>
                );

            case 'analytics':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <div className="grid lg:grid-cols-2 gap-6">
                            <PerformanceChart
                                type="line"
                                title="Performance Over Time"
                                data={analytics?.line_data}
                            />
                            <PerformanceChart
                                type="bar"
                                title="Skill Breakdown"
                                data={analytics?.bar_data}
                            />
                        </div>
                        <TeacherScorecard
                            teacher={{ name: 'Teacher', class: 'Grade 8 Science', duration: '34 min' }}
                            metrics={scorecard?.metrics}
                            details={scorecard?.details}
                        />
                        <div className="grid lg:grid-cols-2 gap-6">
                            <Heatmap type="engagement" title="Engagement Analysis" />
                            <Heatmap type="sentiment" title="Sentiment Patterns" />
                        </div>
                    </div>
                );

            case 'training':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="animate-in fade-in slide-in-from-bottom-4 duration-700"
                    >
                        <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white">
                            <CardHeader className="p-8">
                                <CardTitle className="flex items-center gap-3 text-2xl font-black text-[#142752]">
                                    <BookOpen className="w-8 h-8 text-[#29A36A]" />
                                    Training Modules
                                </CardTitle>
                                <p className="text-slate-400 font-medium">Curated workshops to improve your AI-detected gaps.</p>
                            </CardHeader>
                            <CardContent className="p-8 pt-0">
                                <div className="space-y-6">
                                    {training.map((t, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-center justify-between p-6 bg-slate-50 rounded-[32px] hover:shadow-lg transition-all"
                                        >
                                            <div className="flex items-center gap-6">
                                                <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center ${t.progress === 100
                                                    ? 'bg-green-100 text-[#29A36A]'
                                                    : t.progress > 0
                                                        ? 'bg-amber-100 text-[#F4A825]'
                                                        : 'bg-slate-200 text-slate-400'
                                                    }`}>
                                                    {t.progress === 100 ? (
                                                        <CheckCircle2 className="w-8 h-8" />
                                                    ) : (
                                                        <Video className="w-8 h-8" />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="text-xl font-black text-[#142752]">{t.title}</p>
                                                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">
                                                        {t.status}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-6">
                                                <div className="w-48 hidden md:block">
                                                    <div className="h-3 bg-white rounded-full overflow-hidden shadow-inner">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${t.progress}%` }}
                                                            className={`h-full rounded-full ${t.progress === 100
                                                                ? 'bg-[#29A36A]'
                                                                : t.progress > 0
                                                                    ? 'bg-[#F4A825]'
                                                                    : 'bg-slate-300'
                                                                }`}
                                                        />
                                                    </div>
                                                </div>
                                                <span className="text-xl font-black text-[#142752] w-14 text-right">
                                                    {t.progress}%
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                );

            default:
                return null;
        }
    };

    return (
        <DashboardLayout
            role="teacher"
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onLogout={handleLogout}
        >
            {renderContent()}
        </DashboardLayout>
    );
};

export default TeacherDashboard;
