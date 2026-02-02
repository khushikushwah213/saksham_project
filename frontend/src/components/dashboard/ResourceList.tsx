import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, Download, BookOpen, Video, FileText } from "lucide-react";
import { motion } from "framer-motion";

interface Resource {
    id: number;
    title: string;
    type: "video" | "notes";
    subject: string;
    duration?: string;
    pages?: string;
    url: string;
}

const ResourceList = ({ resources = [] }: { resources?: Resource[] }) => {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between px-4">
                <h3 className="text-2xl font-black text-[#142752] flex items-center gap-3">
                    <BookOpen className="w-8 h-8 text-primary" />
                    Learning Resources
                </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Videos */}
                <div className="space-y-6">
                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest px-4 flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        Video Lessons
                    </h4>
                    <div className="space-y-4">
                        {resources
                            .filter((r) => r.type === "video")
                            .map((res, i) => (
                                <ResourceItem key={res.id} resource={res} index={i} />
                            ))}
                    </div>
                </div>

                {/* Notes */}
                <div className="space-y-6">
                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest px-4 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Study Notes
                    </h4>
                    <div className="space-y-4">
                        {resources
                            .filter((r) => r.type === "notes")
                            .map((res, i) => (
                                <ResourceItem key={res.id} resource={res} index={i} />
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const ResourceItem = ({ resource, index }: { resource: Resource; index: number }) => {
    const Icon = resource.type === "video" ? PlayCircle : BookOpen;
    const colorClass = resource.type === "video" ? "text-blue-600 bg-blue-50" : "text-green-600 bg-green-50";

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group p-6 bg-white rounded-[32px] shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-slate-50 flex items-center justify-between"
        >
            <div className="flex items-center gap-5">
                <div className={`p-4 rounded-2xl group-hover:scale-110 transition-transform ${colorClass}`}>
                    <Icon className="w-7 h-7" />
                </div>
                <div>
                    <h4 className="font-black text-[#142752] text-lg tracking-tight">{resource.title}</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
                        {resource.subject} • {resource.type === "video" ? resource.duration : resource.pages}
                    </p>
                </div>
            </div>
            <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 rounded-xl text-slate-200 group-hover:text-primary group-hover:bg-slate-50"
            >
                <Download className="w-6 h-6" />
            </Button>
        </motion.div>
    );
};

export default ResourceList;
