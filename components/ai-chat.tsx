"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Bot, X, Send, User, Sparkles, Mic, MicOff } from "lucide-react";
import { analyzeSymptom, ChatResponse } from "@/lib/chatbot";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type Message = {
    id: string;
    sender: "user" | "ai";
    text: string;
    specialty?: string;
};

export function AiChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: "1", sender: "ai", text: "Namaste! 🙏 How are you feeling today? You can tell me symptoms in English or Hindi." }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const recognitionRef = useRef<any>(null);

    // Initialize Speech Recognition
    useEffect(() => {
        if (typeof window !== "undefined" && (window as any).webkitSpeechRecognition) {
            const SpeechRecognition = (window as any).webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = "en-IN"; // English (India) - generally good for mixed Hinglish

            recognitionRef.current.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setInput(prev => prev + (prev ? " " : "") + transcript);
                setIsListening(false);
            };

            recognitionRef.current.onerror = (event: any) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }
    }, []);

    const toggleListening = () => {
        if (!recognitionRef.current) {
            alert("Voice input is not supported in this browser. Try Chrome.");
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
        } else {
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), sender: "user", text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        try {
            const response = await analyzeSymptom(userMsg.text);

            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                sender: "ai",
                text: response.text,
                specialty: response.specialty
            };

            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error(error);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleSend();
    };

    const handleBookNow = (specialty: string) => {
        setIsOpen(false);
        router.push(`/search?specialty=${encodeURIComponent(specialty)}`);
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <Button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl transition-all duration-300 z-50",
                    isOpen ? "rotate-90 bg-slate-800" : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105"
                )}
            >
                {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-7 w-7" />}
            </Button>

            {/* Chat Window */}
            <div className={cn(
                "fixed bottom-24 right-6 w-[350px] md:w-[400px] h-[500px] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right",
                isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
            )}>
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center gap-3 text-white">
                    <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                        <h3 className="font-bold">HealthBuddy AI</h3>
                        <p className="text-xs text-blue-100 flex items-center gap-1">
                            <span className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
                            Online
                        </p>
                    </div>
                </div>

                {/* Messages Area */}
                <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={cn("flex flex-col max-w-[85%]", msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start")}>
                            <div className={cn(
                                "p-3 rounded-2xl text-sm shadow-sm",
                                msg.sender === "user"
                                    ? "bg-blue-600 text-white rounded-tr-none"
                                    : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
                            )}>
                                {msg.text}
                            </div>

                            {/* Smart Action Button from AI */}
                            {msg.specialty && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="mt-2 text-xs border-blue-200 text-blue-700 hover:bg-blue-50 bg-white"
                                    onClick={() => handleBookNow(msg.specialty!)}
                                >
                                    Find {msg.specialty}s →
                                </Button>
                            )}
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex items-center gap-1 ml-2 bg-white p-2 rounded-xl w-fit shadow-sm border border-slate-100">
                            <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></span>
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-100 flex gap-2 items-center">
                    {/* Voice Button */}
                    <Button
                        onClick={toggleListening}
                        size="icon"
                        variant={isListening ? "destructive" : "secondary"}
                        className={cn("rounded-full h-10 w-10 shrink-0", isListening && "animate-pulse")}
                        title="Speak symptoms"
                    >
                        {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4 text-black" />}
                    </Button>

                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={isListening ? "Listening..." : "Type symptoms..."}
                        className={cn(
                            "rounded-xl focus-visible:ring-blue-500",
                            "bg-black text-white border-zinc-700 placeholder:text-zinc-500"
                        )}
                    />
                    <Button
                        onClick={handleSend}
                        size="icon"
                        className="rounded-xl bg-blue-600 hover:bg-blue-700 shrink-0"
                        disabled={!input.trim() || isTyping}
                    >
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </>
    );
}
