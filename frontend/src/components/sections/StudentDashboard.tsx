import { useState, useEffect } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import FeedbackForm from "@/components/dashboard/FeedbackForm";
import ResourceList from "@/components/dashboard/ResourceList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
    BookOpen,
    Video,
    FileText,
    HelpCircle,
    MessageSquare,
    Calendar,
    Loader2
} from "lucide-react";
import { studentApi } from "@/lib/api";

const StudentDashboard = ({ userId }: { userId: string }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [overview, setOverview] = useState<any>(null);
    const [resources, setResources] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [overviewRes, resourcesRes] = await Promise.all([
                    studentApi.getOverview(userId),
                    studentApi.getResources(userId)
                ]);

                if (overviewRes.data) setOverview(overviewRes.data);
                if (Array.isArray(resourcesRes.data)) setResources(resourcesRes.data);
            } catch (error) {
                console.error("Error fetching student data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId]);

    const handleLogout = () => {
        window.location.href = '/';
    };

    const handleSubmitFeedback = async (rating: number, feedback: string) => {
        try {
            await studentApi.submitFeedback(userId, rating, feedback);
        } catch (error) {
            console.error(error);
        }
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
                                title="Videos Watched"
                                value={overview?.videos_watched || 12}
                                icon={Video}
                                color="primary"
                                delay={0}
                            />
                            <StatCard
                                title="Notes Downloaded"
                                value={overview?.notes_downloaded || 8}
                                icon={FileText}
                                color="secondary"
                                delay={0.1}
                            />
                            <StatCard
                                title="Feedback Given"
                                value={overview?.feedback_given || 5}
                                icon={MessageSquare}
                                color="amber"
                                delay={0.2}
                            />
                            <StatCard
                                title="Questions Asked"
                                value={overview?.questions_asked || 15}
                                icon={HelpCircle}
                                color="primary"
                                delay={0.3}
                            />
                        </div>

                        <div className="grid lg:grid-cols-2 gap-6">
                            {/* Announcements */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white h-full">
                                    <CardHeader className="p-8 pb-4">
                                        <CardTitle className="flex items-center gap-3 text-2xl font-black text-[#142752]">
                                            <Calendar className="w-7 h-7 text-[#F4A825]" />
                                            Announcements
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-8 pt-0 mt-4">
                                        <div className="space-y-4">
                                            {(overview?.announcements || []).map((item: any, index: number) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between p-5 bg-slate-50 rounded-[24px] hover:translate-x-1 transition-all"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className={`w-12 h-12 rounded-[18px] flex items-center justify-center ${item.type === 'event' ? 'bg-blue-100 text-blue-600' :
                                                                item.type === 'quiz' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'
                                                            }`}>
                                                            {item.type === 'event' ? (
                                                                <Calendar className="w-6 h-6" />
                                                            ) : item.type === 'quiz' ? (
                                                                <FileText className="w-6 h-6" />
                                                            ) : (
                                                                <BookOpen className="w-6 h-6" />
                                                            )}
                                                        </div>
                                                        <span className="font-bold text-[#142752] leading-tight">{item.title}</span>
                                                    </div>
                                                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{item.date}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            {/* Quick Feedback */}
                            <FeedbackForm onSubmit={handleSubmitFeedback} />
                        </div>

                        {/* Resources Preview */}
                        <div className="pt-8">
                            <ResourceList resources={resources} />
                        </div>
                    </div>
                );

            case 'feedback':
                return (
                    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <FeedbackForm onSubmit={handleSubmitFeedback} />
                    </div>
                );

            case 'resources':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard
                                title="Available Videos"
                                value={resources.filter(r => r.type === 'video').length}
                                icon={Video}
                                color="primary"
                                delay={0}
                            />
                            <StatCard
                                title="Study Notes"
                                value={resources.filter(r => r.type === 'notes').length}
                                icon={FileText}
                                color="secondary"
                                delay={0.1}
                            />
                            <StatCard
                                title="Total Modules"
                                value={resources.length}
                                icon={BookOpen}
                                color="amber"
                                delay={0.2}
                            />
                        </div>
                        <ResourceList resources={resources} />
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <DashboardLayout
            role="student"
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onLogout={handleLogout}
        >
            {renderContent()}
        </DashboardLayout>
    );
};

export default StudentDashboard;
