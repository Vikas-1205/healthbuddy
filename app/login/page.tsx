"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Zap, Heart, ShieldCheck, Star, CheckCircle2, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [isDoctor, setIsDoctor] = useState(false);
    const [accessKey, setAccessKey] = useState("");
    const router = useRouter();
    const supabase = createClient();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        console.log("Attempting login with URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);

        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                // Pass doctor_key in the query params so it survives the round trip for existing users
                emailRedirectTo: `${window.location.origin}/auth/callback${isDoctor ? `?doctor_key=${encodeURIComponent(accessKey)}` : ''}`,
                data: {
                    full_name: email.split('@')[0],
                    // We still pass this in case it's a NEW user (Trigger fallback)
                    doctor_key: isDoctor ? accessKey : null,
                }
            },
        });

        if (error) {
            alert("Error sending login link: " + error.message);
            setLoading(false);
        } else {
            setSent(true);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Hero/Visual Side - True Black */}
            <div className="hidden lg:flex relative bg-black flex-col justify-between p-12 text-white overflow-hidden">
                {/* Background Gradients - Monochrome/Neutral */}
                <div className="absolute top-0 left-0 w-full h-full bg-zinc-950 z-0" />
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-zinc-800 rounded-full blur-[150px] opacity-20 z-0" />

                <div className="relative z-10">
                    <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl mb-12 hover:opacity-80 transition-opacity">
                        <Heart className="h-6 w-6 fill-current text-white" />
                        <span>HealthBuddy</span>
                    </Link>

                    <h2 className="text-4xl font-bold leading-tight mb-6 text-white">
                        Healthcare simplified <br /> for everyone.
                    </h2>
                    <p className="text-zinc-400 text-lg max-w-md">
                        Join thousands of patients who trust HealthBuddy for their daily medical needs. Secure, fast, and reliable.
                    </p>
                </div>

                <div className="relative z-10 grid gap-6">
                    <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-xl backdrop-blur-sm border border-zinc-800">
                        <div className="h-10 w-10 bg-zinc-100 rounded-full flex items-center justify-center">
                            <ShieldCheck className="h-6 w-6 text-black" />
                        </div>
                        <div>
                            <div className="font-semibold text-white">HIPAA Compliant</div>
                            <div className="text-sm text-zinc-400">Your data is always secure</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-xl backdrop-blur-sm border border-zinc-800">
                        <div className="h-10 w-10 bg-zinc-100 rounded-full flex items-center justify-center">
                            <Star className="h-6 w-6 text-black fill-current" />
                        </div>
                        <div>
                            <div className="font-semibold text-white">Top Rated Doctors</div>
                            <div className="text-sm text-zinc-400">Access to the best specialists</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Login Form - True Black */}
            <div className="flex items-center justify-center p-6 bg-black text-white">
                <div className="w-full max-w-md space-y-8">
                    <div className="lg:hidden flex justify-center">
                        <Link href="/" className="text-white hover:scale-105 transition-transform">
                            <Heart className="h-10 w-10 fill-current" />
                        </Link>
                    </div>

                    <div className="text-center lg:text-left">
                        <h1 className="text-3xl font-bold tracking-tight text-white">Welcome back</h1>
                        <p className="text-zinc-400 mt-2">
                            Enter your email to access your account
                        </p>
                    </div>

                    {!sent ? (
                        <div className="space-y-6">
                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-zinc-400">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-zinc-700 h-11"
                                        required
                                    />
                                </div>

                                {/* Doctor Access Mock */}
                                <div className="flex items-center space-x-2 py-2">
                                    <Checkbox
                                        id="doctor-mode"
                                        checked={isDoctor}
                                        onCheckedChange={(c) => setIsDoctor(c)}
                                        className="border-zinc-700 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                                    />
                                    <Label
                                        htmlFor="doctor-mode"
                                        className="text-sm font-medium leading-none cursor-pointer text-zinc-400 select-none"
                                    >
                                        Login as Doctor
                                    </Label>
                                </div>

                                {isDoctor && (
                                    <div className="space-y-2 animate-in slide-in-from-top-2 duration-200">
                                        <Label htmlFor="access-key" className="text-blue-400">Doctor Access Key</Label>
                                        <Input
                                            id="access-key"
                                            type="password"
                                            placeholder="Enter secure key (HB2025)"
                                            value={accessKey}
                                            onChange={(e) => setAccessKey(e.target.value)}
                                            className="bg-blue-950/20 border-blue-900/50 text-blue-100 placeholder:text-blue-900/50 focus:border-blue-500/50 h-11"
                                        />
                                    </div>
                                )}

                                <Button disabled={loading} className="w-full h-11 bg-white text-black hover:bg-zinc-200 font-semibold" type="submit">
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Send Magic Link
                                </Button>
                            </form>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-zinc-800" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-black px-2 text-zinc-500">
                                        Or continue with
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Button variant="outline" type="button" disabled className="h-11 border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white">
                                    Google
                                </Button>
                                <Button variant="outline" type="button" disabled className="h-11 border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white">
                                    Apple
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center space-y-6 py-8 animate-in fade-in zoom-in duration-500">
                            <div className="h-24 w-24 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                                <div className="absolute inset-0 rounded-full bg-zinc-800 animate-ping opacity-25" />
                                <CheckCircle2 className="h-12 w-12 text-white" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-semibold text-white">Check your email</h3>
                                <p className="text-zinc-400 max-w-xs mx-auto">
                                    We've sent a magic link to <span className="font-medium text-white">{email}</span>
                                </p>
                            </div>
                            <Button variant="outline" onClick={() => setSent(false)} className="mt-4 border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white">
                                Use a different email
                            </Button>
                        </div>
                    )}

                    <p className="px-8 text-center text-sm text-zinc-500">
                        By clicking continue, you agree to our{" "}
                        <Link href="#" className="underline underline-offset-4 hover:text-white">
                            Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="#" className="underline underline-offset-4 hover:text-white">
                            Privacy Policy
                        </Link>
                        .
                    </p>
                </div>
            </div>
        </div >
    );
}
