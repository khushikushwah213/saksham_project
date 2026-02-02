import type { ReactNode } from "react";
import { LogOut, BookOpen, MessageSquare, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardLayoutProps {
    children: ReactNode;
    role: "student" | "teacher" | "principal";
    activeTab: string;
    onTabChange: (tab: string) => void;
    onLogout: () => void;
}

const DashboardLayout = ({
    children,
    role,
    activeTab,
    onTabChange,
    onLogout,
}: DashboardLayoutProps) => {
    const getTabs = () => {
        switch (role) {
            case "teacher":
                return [
                    { id: "overview", label: "Overview", icon: Layout },
                    { id: "upload", label: "Upload Session", icon: BookOpen },
                    { id: "analytics", label: "Deep Analytics", icon: MessageSquare },
                    { id: "training", label: "Upskilling", icon: GraduationCap },
                ];
            case "student":
                return [
                    { id: "overview", label: "Overview", icon: Layout },
                    { id: "resources", label: "Learning Center", icon: BookOpen },
                    { id: "feedback", label: "My Feedback", icon: MessageSquare },
                ];
            case "principal":
                return [
                    { id: "overview", label: "School Overview", icon: Layout },
                    { id: "resources", label: "Reports", icon: BookOpen },
                    { id: "feedback", label: "Performance", icon: MessageSquare },
                ];
            default:
                return [];
        }
    };

    const tabs = getTabs();

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col">
                <div className="p-8 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <span className="font-bold text-xl text-[#142752]">Saksham</span>
                    </div>
                </div>

                <nav className="flex-grow p-4 space-y-2 mt-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === tab.id
                                ? "bg-primary/10 text-primary shadow-sm"
                                : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                                }`}
                        >
                            <tab.icon className="w-5 h-5" />
                            {tab.label}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <Button
                        variant="ghost"
                        onClick={onLogout}
                        className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 font-bold rounded-xl"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        Log Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow overflow-y-auto">
                <header className="bg-white border-b border-slate-200 h-20 flex items-center justify-between px-8 sticky top-0 z-10 backdrop-blur-md bg-white/80">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-black text-[#142752] capitalize">
                            {role} {activeTab}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-md"></div>
                        <span className="font-bold text-[#142752]">User</span>
                    </div>
                </header>

                <div className="p-8 max-w-7xl mx-auto">{children}</div>
            </main>
        </div>
    );
};

const GraduationCap = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
);

export default DashboardLayout;
