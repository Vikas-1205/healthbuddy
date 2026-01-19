"use client";

import { Button } from "@/components/ui/button";
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, MoreVertical, LayoutGrid, Users, Heart, ThumbsUp } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

type Reaction = {
    id: number;
    emoji: string;
    x: number;
};

export default function VideoCallPage() {
    const router = useRouter();
    const [micOn, setMicOn] = useState(true);
    const [videoOn, setVideoOn] = useState(true);
    const [time, setTime] = useState(0);
    const [reactions, setReactions] = useState<Reaction[]>([]);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const triggerReaction = (emoji: string) => {
        const newReaction = {
            id: Date.now(),
            emoji,
            x: Math.random() * 100 - 50, // Screen center offset
        };
        setReactions(prev => [...prev, newReaction]);

        // Cleanup after animation
        setTimeout(() => {
            setReactions(prev => prev.filter(r => r.id !== newReaction.id));
        }, 2000);
    };

    return (
        <div className="h-screen bg-slate-950 text-white overflow-hidden flex flex-col relative font-sans">
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 z-0 pointer-events-none" />

            {/* Header / Top Bar */}
            <div className="absolute top-0 left-0 right-0 p-6 z-20 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 font-bold text-lg text-white/80">
                        <Heart className="h-5 w-5 fill-current text-primary" />
                        <span className="hidden sm:inline">HealthBuddy</span>
                    </div>
                    <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                        <div className="h-2.5 w-2.5 rounded-full bg-red-500 animate-[pulse_1.5s_infinite]" />
                        <span className="font-mono font-medium tracking-wider text-sm">{formatTime(time)}</span>
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <div className="text-lg font-semibold text-white/90 shadow-sm">Dr. Anjali Sharma</div>
                    <div className="text-xs text-blue-400 font-medium tracking-wide uppercase">Cardiologist</div>
                </div>

                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full h-10 w-10">
                    <LayoutGrid className="h-5 w-5" />
                </Button>
            </div>

            {/* Main Video Area (Doctor) */}
            <div className="flex-1 relative flex items-center justify-center z-10">
                {/* Connecting / Placeholder Animation */}
                <div className="flex flex-col items-center gap-8 relative">
                    {/* Pulse Ring */}
                    <div className="absolute inset-0 -m-20 border border-blue-500/20 rounded-full animate-[ping_3s_linear_infinite]" />
                    <div className="absolute inset-0 -m-12 border border-blue-500/30 rounded-full animate-[ping_3s_linear_infinite_1s]" />

                    <div className="h-32 w-32 bg-slate-800/50 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/10 shadow-2xl relative z-10">
                        <Users className="h-12 w-12 text-blue-400" />
                    </div>
                    <div className="text-center space-y-2 relative z-10">
                        <h2 className="text-2xl font-light text-white">Waiting for doctor...</h2>
                        <p className="text-slate-400 text-sm">Reviewing your reports</p>
                    </div>
                </div>

                {/* Floating Reactions Container */}
                <div className="absolute bottom-32 right-8 w-20 h-96 pointer-events-none z-50 flex flex-col-reverse items-center">
                    <AnimatePresence>
                        {reactions.map(r => (
                            <motion.div
                                key={r.id}
                                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                                animate={{ opacity: 1, y: -400, x: r.x, scale: 1.5 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="absolute text-4xl drop-shadow-lg"
                            >
                                {r.emoji}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Self View (PIP) */}
            <motion.div
                className={cn(
                    "absolute top-24 right-6 w-40 h-56 bg-slate-900/90 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-30",
                    !videoOn && "flex items-center justify-center bg-slate-800"
                )}
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                whileHover={{ scale: 1.05 }}
            >
                {videoOn ? (
                    <div className="w-full h-full bg-slate-800 animate-pulse relative">
                        <div className="absolute bottom-3 left-3 flex gap-1">
                            <div className="h-1 w-1 bg-green-500 rounded-full" />
                            <div className="h-1 w-1 bg-green-500 rounded-full animate-bounce delay-75" />
                            <div className="h-1 w-1 bg-green-500 rounded-full animate-bounce delay-150" />
                        </div>
                    </div>
                ) : (
                    <VideoOff className="h-8 w-8 text-slate-500" />
                )}
            </motion.div>

            {/* Floating Glass Control Bar */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50">
                <div className="flex items-center gap-4 bg-black/60 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10 shadow-2xl hover:scale-105 transition-transform duration-300">
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn("rounded-full h-12 w-12 transition-colors", micOn ? "bg-white/10 hover:bg-white/20 text-white" : "bg-red-500/90 hover:bg-red-600 text-white")}
                        onClick={() => setMicOn(!micOn)}
                    >
                        {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn("rounded-full h-12 w-12 transition-colors", videoOn ? "bg-white/10 hover:bg-white/20 text-white" : "bg-red-500/90 hover:bg-red-600 text-white")}
                        onClick={() => setVideoOn(!videoOn)}
                    >
                        {videoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                    </Button>

                    {/* Reaction Trigger */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full h-12 w-12 bg-gradient-to-tr from-pink-500/20 to-purple-500/20 hover:from-pink-500/40 hover:to-purple-500/40 text-pink-400 border border-pink-500/30"
                        onClick={() => triggerReaction("❤️")}
                    >
                        <Heart className="h-5 w-5 fill-current" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full h-12 w-12 bg-white/10 hover:bg-white/20 text-white"
                        onClick={() => triggerReaction("👍")}
                    >
                        <ThumbsUp className="h-5 w-5" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full h-12 w-12 bg-blue-500/20 hover:bg-blue-500/40 text-blue-400 border border-blue-500/30 ml-2"
                        title="Write Prescription"
                        onClick={() => window.open("/doctor/prescriptions", "_blank")}
                    >
                        <MessageSquare className="h-5 w-5" />
                    </Button>

                    <div className="w-px h-8 bg-white/10 mx-2" />

                    <Button
                        variant="destructive"
                        size="lg"
                        className="rounded-full h-12 px-8 bg-red-600 hover:bg-red-700 shadow-lg shadow-red-900/50"
                        onClick={() => router.push('/dashboard')}
                    >
                        <PhoneOff className="h-5 w-5 mr-2" /> End
                    </Button>
                </div>
            </div>
        </div>
    );
}
