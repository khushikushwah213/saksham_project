import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
    const location = useLocation();

    useEffect(() => {
        console.error(
            "404 Error: User attempted to access non-existent route:",
            location.pathname
        );
    }, [location.pathname]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="text-center space-y-6 max-w-md">
                <h1 className="text-9xl font-black text-[#142752] opacity-10">404</h1>
                <div className="space-y-2">
                    <h2 className="text-3xl font-black text-[#142752]">Page Not Found</h2>
                    <p className="text-slate-400 font-medium leading-relaxed">
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                </div>
                <Button
                    onClick={() => window.location.href = '/'}
                    className="h-14 px-10 bg-[#142752] hover:bg-[#263D73] rounded-2xl font-black text-white shadow-xl shadow-[#142752]/20"
                >
                    Return Home
                </Button>
            </div>
        </div>
    );
};

export default NotFound;
