import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Video, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { teacherApi } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

interface UploadSectionProps {
    userId: string;
    onAnalysisComplete: () => void;
}

const UploadSection = ({ userId, onAnalysisComplete }: UploadSectionProps) => {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<'idle' | 'uploading' | 'analyzing' | 'completed'>('idle');
    const [progress, setProgress] = useState(0);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleStartAnalysis = async () => {
        if (!file) return;

        setStatus('uploading');

        try {
            // Call API to register the upload
            await teacherApi.uploadSession(userId, file);

            // Simulate upload progress
            for (let i = 0; i <= 100; i += 20) {
                setProgress(i);
                await new Promise(r => setTimeout(r, 150));
            }

            setStatus('analyzing');
            await new Promise(r => setTimeout(r, 2000));

            setStatus('completed');
            setTimeout(() => {
                onAnalysisComplete();
            }, 500);
        } catch (error) {
            console.error("Upload failed:", error);
            setStatus('idle');
        }
    };

    return (
        <Card className="border-none shadow-2xl rounded-[50px] overflow-hidden bg-white border border-white">
            <CardContent className="p-12">
                <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
                    <AnimatePresence mode="wait">
                        {status === 'idle' && (
                            <motion.div
                                key="idle"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-8"
                            >
                                <div className="w-24 h-24 bg-slate-50 rounded-[32px] flex items-center justify-center mx-auto hover:scale-110 transition-transform cursor-pointer relative group">
                                    <input
                                        type="file"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        accept="video/*"
                                        onChange={handleFileChange}
                                    />
                                    <Upload className="w-10 h-10 text-[#142752]" />
                                </div>
                                <div>
                                    <h2 className="text-4xl font-black text-[#142752] mb-4 tracking-tighter">Upload Evaluation Media</h2>
                                    <p className="text-lg text-slate-400 font-medium">
                                        Upload your teaching video or audio recording for AI-powered evaluation of pedagogy, engagement, and tone.
                                    </p>
                                </div>
                                {file && (
                                    <div className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-2xl mx-auto w-fit">
                                        <Video className="w-5 h-5 text-[#29A36A]" />
                                        <span className="font-bold text-[#142752]">{file.name}</span>
                                    </div>
                                )}
                                <Button
                                    onClick={handleStartAnalysis}
                                    disabled={!file}
                                    className="h-16 px-12 bg-[#142752] hover:bg-[#263D73] rounded-2xl font-black text-white text-lg shadow-xl shadow-[#142752]/20 transition-all active:scale-95"
                                >
                                    Start AI Analysis
                                    <Sparkles className="w-5 h-5 ml-3 text-amber-400" />
                                </Button>
                            </motion.div>
                        )}

                        {status === 'uploading' && (
                            <motion.div
                                key="uploading"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-8 w-full"
                            >
                                <div className="text-center">
                                    <h3 className="text-3xl font-black text-[#142752] mb-2">Uploading Session...</h3>
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{progress}% Complete</p>
                                </div>
                                <div className="w-full h-4 bg-slate-50 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-[#142752]"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                    />
                                </div>
                            </motion.div>
                        )}

                        {status === 'analyzing' && (
                            <motion.div
                                key="analyzing"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-8"
                            >
                                <div className="w-24 h-24 bg-[#142752] rounded-[32px] flex items-center justify-center mx-auto animate-pulse">
                                    <Loader2 className="w-10 h-10 text-white animate-spin" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-[#142752] mb-2 tracking-tighter">AI Analysis in Progress</h3>
                                    <p className="text-lg text-slate-400 font-medium leading-relaxed">
                                        Removing noise, identifying pauses, detecting sentiment, and evaluating clarity...
                                    </p>
                                </div>
                            </motion.div>
                        )}

                        {status === 'completed' && (
                            <motion.div
                                key="completed"
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-8"
                            >
                                <div className="w-24 h-24 bg-[#29A36A] rounded-[32px] flex items-center justify-center mx-auto shadow-2xl shadow-green-200">
                                    <CheckCircle2 className="w-12 h-12 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-[#29A36A] mb-2 tracking-tighter">Analysis Fixed!</h3>
                                    <p className="text-lg text-slate-400 font-medium">
                                        Evaluation report generated and available on your dashboard.
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
};

export default UploadSection;
