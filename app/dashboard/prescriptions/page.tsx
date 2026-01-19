"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Calendar, User, ChevronRight, Loader2, Pill } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

type Prescription = {
    id: string;
    doctor_id: string;
    patient_name: string;
    diagnosis: string;
    advice: string;
    created_at: string;
    doctors: {
        name: string;
        specialty: string;
    };
    prescription_medicines: {
        name: string;
        dosage: string;
        frequency: string;
        duration: string;
    }[];
};

export default function PatientPrescriptionsPage() {
    const supabase = createClient();
    const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPrescriptions() {
            setLoading(true);
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                setLoading(false);
                return;
            }

            // Ideally we match by patient_id, but per schema we are matching by metadata name for now
            // or simply showing all for demo if RLS allows. 
            // Let's assume the user can see prescriptions where patient_name matches their name
            // OR we will update the RLS/Schema later to be more robust. 
            // For now, let's fetch based on a simple "patient_name" match from user metadata.

            const userName = user.user_metadata.full_name;

            const { data, error } = await supabase
                .from('prescriptions')
                .select(`
                    *,
                    doctors (
                        name,
                        specialty
                    ),
                    prescription_medicines (*)
                `)
                .eq('patient_name', userName)
                .order('created_at', { ascending: false });

            if (!error && data) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                setPrescriptions(data as any);
            } else {
                console.error(error);
            }
            setLoading(false);
        }

        fetchPrescriptions();
    }, [supabase]);

    return (
        <div className="min-h-screen bg-black pb-20 text-white p-6">
            <header className="mb-8">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                    <FileText className="h-6 w-6 text-emerald-500" />
                    My Prescriptions
                </h1>
                <p className="text-zinc-400 text-sm mt-1">Digital records from your doctors</p>
            </header>

            {loading ? (
                <div className="flex justify-center p-12">
                    <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
                </div>
            ) : prescriptions.length === 0 ? (
                <div className="text-center p-12 bg-zinc-900/50 rounded-xl border border-zinc-800 border-dashed">
                    <div className="h-16 w-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FileText className="h-8 w-8 text-zinc-600" />
                    </div>
                    <h3 className="font-semibold text-lg">No prescriptions found</h3>
                    <p className="text-zinc-500 text-sm mt-1">Prescriptions written by your doctor will appear here.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {prescriptions.map((prescription) => (
                        <Dialog key={prescription.id}>
                            <DialogTrigger asChild>
                                <div className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-zinc-900 transition-colors group">
                                    <div className="flex gap-4 items-center">
                                        <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-white text-lg">{prescription.diagnosis}</p>
                                            <div className="flex items-center gap-2 text-sm text-zinc-400 mt-1">
                                                <User className="h-3 w-3" />
                                                <span>{prescription.doctors?.name || "Doctor"}</span>
                                                <span className="text-zinc-600">•</span>
                                                <Calendar className="h-3 w-3" />
                                                <span>{new Date(prescription.created_at).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-zinc-600 group-hover:text-white" />
                                </div>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl bg-white text-black font-serif p-0 overflow-hidden border-0">
                                <DialogHeader className="p-8 pb-4 border-b border-blue-900">
                                    <DialogTitle className="text-2xl font-bold text-blue-900 uppercase tracking-widest flex justify-between items-center">
                                        <span>Prescription</span>
                                    </DialogTitle>
                                    <div className="text-sm mt-2 font-sans text-slate-500">
                                        <p className="font-bold text-black">{prescription.doctors?.name}</p>
                                        <p>{prescription.doctors?.specialty}</p>
                                    </div>
                                </DialogHeader>
                                <div className="p-8 bg-slate-50/50 min-h-[400px]">
                                    <div className="grid grid-cols-2 gap-8 mb-8 font-sans">
                                        <div>
                                            <p className="text-xs uppercase font-bold text-slate-400">Diagnosis</p>
                                            <p className="font-bold text-lg text-blue-900">{prescription.diagnosis}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase font-bold text-slate-400">Date</p>
                                            <p className="font-bold text-lg">{new Date(prescription.created_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>

                                    <div className="mb-8">
                                        <h3 className="font-serif italic text-2xl font-bold text-blue-900 mb-4 border-b border-black/10 pb-2">Rx</h3>
                                        <div className="space-y-4">
                                            {prescription.prescription_medicines.map((med, i) => (
                                                <div key={i} className="flex items-start gap-4 font-sans">
                                                    <span className="text-slate-400 font-mono pt-0.5">{i + 1}.</span>
                                                    <div className="flex-1">
                                                        <p className="font-bold text-lg">{med.name}</p>
                                                        <div className="flex gap-2 text-sm text-slate-500 mt-0.5">
                                                            <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{med.dosage}</span>
                                                            <span>•</span>
                                                            <span>{med.frequency}</span>
                                                            <span>•</span>
                                                            <span>{med.duration}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {prescription.advice && (
                                        <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 font-sans text-sm text-amber-900">
                                            <p className="font-bold mb-1 uppercase text-xs tracking-wider text-amber-700">Advice</p>
                                            <p>{prescription.advice}</p>
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 bg-slate-100 flex justify-end gap-2 no-print">
                                    <Button variant="outline" onClick={() => window.print()}>Print</Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>
            )}
        </div>
    );
}
