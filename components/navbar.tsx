"use client";

import Link from "next/link";
import { Heart, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/components/language-provider";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

export function Navbar() {
    const { t, language, setLanguage } = useTranslation();

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'hi' : 'en');
    };

    const [user, setUser] = useState<any>(null);
    const supabase = createClient();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
        };
        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setUser(null);
    };

    return (
        <header className="px-6 py-4 flex items-center justify-between glass-nav">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary hover:opacity-80 transition-opacity">
                <Heart className="h-6 w-6 fill-current" />
                <span>HealthBuddy</span>
            </Link>
            <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
                <Link href="/search" className="hover:text-primary transition-colors">{t('nav.findDoctors')}</Link>
                <Link href="/dashboard" className="hover:text-primary transition-colors">{t('nav.videoConsult')}</Link>
                <Link href="#" className="hover:text-primary transition-colors">{t('nav.medicines')}</Link>
                <Link href="/dashboard" className="hover:text-primary transition-colors">{t('nav.labTests')}</Link>
            </nav>
            <div className="flex gap-2 items-center">
                <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-1">
                    <Globe className="h-4 w-4" />
                    {language === 'en' ? 'हिंदी' : 'English'}
                </Button>

                {user ? (
                    <div className="flex items-center gap-2">
                        <Link href="/dashboard">
                            <Button size="sm" variant="ghost" className="font-semibold">
                                {user.email?.split('@')[0]}
                            </Button>
                        </Link>
                        <Button size="sm" variant="outline" onClick={handleLogout}>
                            Logout
                        </Button>
                    </div>
                ) : (
                    <>
                        <Link href="/login">
                            <Button variant="outline" size="sm" className="hidden sm:flex">{t('nav.login')}</Button>
                        </Link>
                        <Link href="/login">
                            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">{t('nav.signup')}</Button>
                        </Link>
                    </>
                )}
            </div>
        </header>
    );
}
