import { useState } from "react";
import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import SolutionSection from "@/components/sections/SolutionSection";
import FutureTechSection from "@/components/sections/FutureTechSection";
import LoginPortal from "@/components/sections/LoginPortal";
import PrincipalDashboard from "@/components/sections/PrincipalDashboard";
import TeacherDashboard from "@/components/sections/TeacherDashboard";
import StudentDashboard from "@/components/sections/StudentDashboard";
import { authApi } from "@/lib/api";

const Index = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState<{ role: 'principal' | 'teacher' | 'student'; id: string } | null>(null);


    const handleGetStarted = () => {

        // Smooth scroll to login portal
        setTimeout(() => {
            const element = document.getElementById('login-portal');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const handleRoleSelect = async (role: 'principal' | 'teacher' | 'student') => {
        try {
            const response = await authApi.login(role);
            if (response.data && response.data.success) {
                setIsLoggedIn(true);
                setUser({
                    role: response.data.user.role,
                    id: response.data.user.username // Use username as the ID for X-User-ID header
                });
                window.scrollTo(0, 0);
            } else {
                console.error("Login failed:", response.error);
                // Fallback for demo if backend is not reachable but we want to show UI
                setIsLoggedIn(true);
                const mockId = role === 'principal' ? 'principal_jane' : role === 'teacher' ? 'teacher_john' : 'student_alice';
                setUser({ role, id: mockId });
                window.scrollTo(0, 0);
            }
        } catch (error) {
            console.error("Login Error:", error);
            // Fallback
            setIsLoggedIn(true);
            const mockId = role === 'principal' ? 'principal_jane' : role === 'teacher' ? 'teacher_john' : 'student_alice';
            setUser({ role, id: mockId });
            window.scrollTo(0, 0);
        }
    };

    if (isLoggedIn && user) {
        switch (user.role) {
            case 'principal':
                return <PrincipalDashboard userId={user.id} />;
            case 'teacher':
                return <TeacherDashboard userId={user.id} />;
            case 'student':
                return <StudentDashboard userId={user.id} />;
            default:
                return null;
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <HeroSection onGetStarted={handleGetStarted} />
            <div id="dashboard-section">
                <ProblemSection />
            </div>
            <SolutionSection />
            <FutureTechSection />
            <LoginPortal onSelectRole={handleRoleSelect} />

            <footer className="py-12 bg-[#142752] text-white text-center">
                <p className="font-bold opacity-50">&copy; 2025 Saksham Grameen. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Index;
