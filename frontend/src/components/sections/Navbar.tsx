import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap, LogOut } from "lucide-react";

interface NavbarProps {
    onGetStarted: () => void;
    isLoggedIn?: boolean;
}

const Navbar = ({ onGetStarted, isLoggedIn = false }: NavbarProps) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = isLoggedIn ? [] : [
        { label: "Problem", href: "#problem" },
        { label: "Solution", href: "#solution" },
        { label: "Technology", href: "#technology" },
        { label: "Login", href: "#login-portal" },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isLoggedIn
                ? 'bg-white/90 backdrop-blur-xl shadow-elegant border-b border-slate-100'
                : 'bg-transparent'
                }`}
        >
            <nav className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg ${isScrolled || isLoggedIn ? 'bg-[#142752]' : 'bg-white/10 backdrop-blur-md border border-white/20'
                            }`}>
                            <GraduationCap className={`w-7 h-7 ${isScrolled || isLoggedIn ? 'text-white' : 'text-white'}`} />
                        </div>
                        <span className={`text-2xl font-extrabold tracking-tight transition-colors duration-300 ${isScrolled || isLoggedIn ? 'text-[#142752]' : 'text-white'
                            }`}>
                            Saksham <span className="text-[#29A36A]">Grameen</span>
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    {!isLoggedIn && (
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className={`text-xs font-bold tracking-widest uppercase transition-colors hover:opacity-70 ${isScrolled ? 'text-[#142752]' : 'text-white'
                                        }`}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    )}

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <Button
                            variant={isLoggedIn ? "outline" : (isScrolled ? "default" : "hero")}
                            size="sm"
                            onClick={onGetStarted}
                            className={isLoggedIn ? "border-slate-200 text-slate-500 font-bold" : ""}
                        >
                            {isLoggedIn ? (
                                <span className="flex items-center gap-2">
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </span>
                            ) : "Get Started"}
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? (
                            <X className={`w-6 h-6 ${isScrolled || isLoggedIn ? 'text-[#142752]' : 'text-white'}`} />
                        ) : (
                            <Menu className={`w-6 h-6 ${isScrolled || isLoggedIn ? 'text-[#142752]' : 'text-white'}`} />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:hidden mt-4 p-6 bg-white rounded-3xl shadow-2xl border border-slate-50"
                    >
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="text-[#142752] font-black text-xs uppercase tracking-widest"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <Button
                                variant={isLoggedIn ? "outline" : "default"}
                                className="w-full h-12 rounded-xl font-bold"
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    onGetStarted();
                                }}
                            >
                                {isLoggedIn ? "Logout" : "Get Started"}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </nav>
        </motion.header>
    );
};

export default Navbar;
