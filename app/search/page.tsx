"use client";

import { DoctorCard } from "@/components/doctor-card";
import { Search, Filter, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/components/language-provider";
import { Navbar } from "@/components/navbar";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { useState, useEffect } from "react";
import { api, Doctor } from "@/lib/api";

import { useSearchParams } from "next/navigation"; // Add import

import { Suspense } from "react"; // Add Suspense import

function SearchContent() {
    const { t } = useTranslation();
    const searchParams = useSearchParams();
    const initialSpecialty = searchParams.get("specialty") || "All";

    const [query, setQuery] = useState("");
    const [specialty, setSpecialty] = useState(initialSpecialty);
    const [results, setResults] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const paramSpecialty = searchParams.get("specialty");
        if (paramSpecialty && paramSpecialty !== specialty) {
            setSpecialty(paramSpecialty);
        }
    }, [searchParams]);

    useEffect(() => {
        const timer = setTimeout(async () => {
            setLoading(true);
            const data = await api.searchDoctors(query, specialty);
            setResults(data);
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [query, specialty]);

    const specialties = ["All", "Cardiologist", "General Physician", "Dermatologist", "Pediatrician", "Neurologist"];

    return (
        <div className="min-h-screen bg-muted/20">
            <Navbar />
            <FadeIn>
                <header className="bg-primary pb-12 pt-8 px-6 text-primary-foreground sticky top-0 z-10 transition-all">
                    <div className="max-w-4xl mx-auto space-y-4">
                        <h1 className="text-2xl font-bold">{t('search.title')}</h1>
                        <div className="relative">
                            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={t('search.placeholder')}
                                className="w-full p-3 pl-10 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent shadow-md"
                            />
                        </div>
                    </div>
                </header>
            </FadeIn>

            <div className="max-w-4xl mx-auto px-4 -mt-6 pb-20 space-y-6">
                {/* Filters */}
                <FadeIn delay={0.2} className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    <Button variant="secondary" size="sm" className="rounded-full shadow-sm flex gap-2 pointer-events-none">
                        <Filter className="h-4 w-4" /> {t('search.filter')}
                    </Button>
                    {specialties.map(s => (
                        <Button
                            key={s}
                            variant={specialty === s ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSpecialty(s)}
                            className={`rounded-full shadow-sm whitespace-nowrap border-none ${specialty === s ? "" : "bg-background"}`}
                        >
                            {s}
                        </Button>
                    ))}
                </FadeIn>

                <div className="min-h-[200px]">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
                            <Loader2 className="h-8 w-8 animate-spin mb-2" />
                            <p>Searching...</p>
                        </div>
                    ) : results.length > 0 ? (
                        <StaggerContainer className="space-y-4">
                            {results.map(doctor => (
                                <StaggerItem key={doctor.id}>
                                    <DoctorCard doctor={doctor} />
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    ) : (
                        <div className="text-center py-10 text-muted-foreground">
                            <p>No doctors found matching your criteria.</p>
                            <Button variant="link" onClick={() => { setQuery(""); setSpecialty("All"); }}>Clear filters</Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-muted/20 flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
            <SearchContent />
        </Suspense>
    );
}
