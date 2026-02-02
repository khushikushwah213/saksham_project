import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send, MessageSquare, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const FeedbackForm = ({ onSubmit }: { onSubmit?: (rating: number, comment: string) => Promise<void> }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async () => {
        if (rating === 0) return;
        setSubmitting(true);
        try {
            if (onSubmit) {
                await onSubmit(rating, comment);
            }
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 3000);
            setRating(0);
            setComment("");
        } catch (error) {
            console.error(error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
        >
            <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white">
                <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3 text-2xl font-black text-[#142752]">
                        <MessageSquare className="w-7 h-7 text-green-500" />
                        Class Feedback
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 p-10 pt-4">
                    <div className="flex justify-between gap-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <button
                                key={s}
                                onClick={() => setRating(s)}
                                className={`w-12 h-12 rounded-2xl transition-all duration-300 font-black text-lg ${rating >= s
                                        ? "bg-amber-400 text-white scale-110 shadow-lg shadow-amber-100"
                                        : "bg-slate-50 text-slate-300 hover:bg-slate-100"
                                    }`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Tell us about today's session... (Totally Anonymous)"
                            className="w-full h-32 p-6 bg-slate-50 border-none rounded-3xl text-sm font-medium focus:ring-4 focus:ring-primary/5 transition-all resize-none placeholder:text-slate-300"
                        />
                    </div>
                    <Button
                        onClick={handleSubmit}
                        disabled={submitting || rating === 0}
                        className={`w-full h-14 rounded-2xl font-black transition-all shadow-xl ${submitted ? "bg-green-500 hover:bg-green-600" : "bg-[#142752] hover:bg-[#263D73]"
                            } text-white`}
                    >
                        {submitting ? "Sending..." : submitted ? "Feedback Received!" : "Submit Anonymously"}
                        {!submitting && !submitted && <Send className="w-4 h-4 ml-3" />}
                        {submitted && <CheckCircle2 className="w-4 h-4 ml-3" />}
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default FeedbackForm;
