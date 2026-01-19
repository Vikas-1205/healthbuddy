"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Printer, FileText, Save, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Medicine = {
    id: number;
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
};

type DoctorProfile = {
    id: string;
    name: string;
    specialty: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    availability?: any;
    fee?: string;
};

export default function PrescriptionsPage() {
    const supabase = createClient();
    const [patientName, setPatientName] = useState("");
    const [age, setAge] = useState(""); // treating as string "28 / Male"
    const [medicines, setMedicines] = useState<Medicine[]>([
        { id: 1, name: "", dosage: "", frequency: "", duration: "" }
    ]);
    const [diagnosis, setDiagnosis] = useState("");
    const [advice, setAdvice] = useState("");

    const [doctor, setDoctor] = useState<DoctorProfile | null>(null);
    const [loading, setLoading] = useState(false);
    const [fetchingDoctor, setFetchingDoctor] = useState(true);

    useEffect(() => {
        async function fetchDoctor() {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) return;

                const { data, error } = await supabase
                    .from('doctors')
                    .select('*')
                    .eq('profile_id', user.id)
                    .single();

                if (data && !error) {
                    setDoctor(data);
                }
            } catch (error) {
                console.error("Error fetching doctor:", error);
            } finally {
                setFetchingDoctor(false);
            }
        }
        fetchDoctor();
    }, [supabase]);

    const addMedicine = () => {
        setMedicines([...medicines, { id: Date.now(), name: "", dosage: "", frequency: "", duration: "" }]);
    };

    const removeMedicine = (id: number) => {
        setMedicines(medicines.filter(m => m.id !== id));
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateMedicine = (id: number, field: keyof Medicine, value: string) => {
        setMedicines(medicines.map(m => m.id === id ? { ...m, [field]: value } : m));
    };

    const handlePrint = () => {
        window.print();
    };

    const handleSave = async () => {
        if (!doctor) {
            alert("No doctor profile found. Cannot save.");
            return;
        }
        if (!patientName || !diagnosis) {
            alert("Please fill in Patient Name and Diagnosis.");
            return;
        }

        setLoading(true);
        try {
            // 1. Create Prescription
            const { data: prescription, error: presError } = await supabase
                .from('prescriptions')
                .insert({
                    doctor_id: doctor.id,
                    patient_name: patientName,
                    patient_age_sex: age,
                    diagnosis: diagnosis,
                    advice: advice
                })
                .select()
                .single();

            if (presError || !prescription) throw presError;

            // 2. Create Medicines
            const medicinesToInsert = medicines
                .filter(m => m.name.trim() !== "")
                .map(m => ({
                    prescription_id: prescription.id,
                    name: m.name,
                    dosage: m.dosage,
                    frequency: m.frequency,
                    duration: m.duration
                }));

            if (medicinesToInsert.length > 0) {
                const { error: medError } = await supabase
                    .from('prescription_medicines')
                    .insert(medicinesToInsert);

                if (medError) throw medError;
            }

            alert("Prescription saved successfully!");
        } catch (error) {
            console.error(error);
            alert("Failed to save prescription. Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white text-black p-8 font-serif">
            {/* Print-only CSS */}
            <style jsx global>{`
                @media print {
                    @page { margin: 0; }
                    body { -webkit-print-color-adjust: exact; }
                    .no-print { display: none !important; }
                    .print-area { padding: 40px !important; }
                }
            `}</style>

            <div className="max-w-3xl mx-auto print-area bg-white min-h-[1100px] shadow-2xl print:shadow-none p-12 relative">
                {/* Header */}
                <header className="border-b-4 border-blue-900 pb-6 mb-8 flex justify-between items-start">
                    <div>
                        {fetchingDoctor ? (
                            <div className="h-16 w-48 bg-slate-200 animate-pulse rounded"></div>
                        ) : (
                            <>
                                <h1 className="text-3xl font-bold text-blue-900 uppercase tracking-widest">
                                    {doctor?.name || "Dr. HealthBuddy"}
                                </h1>
                                <p className="text-sm font-semibold mt-1">
                                    {doctor?.specialty || "Specialist"}
                                </p>
                            </>
                        )}
                        <p className="text-xs text-slate-500">Reg No: HBC-{new Date().getFullYear()}-0000</p>
                    </div>
                    <div className="text-right">
                        <div className="flex items-center gap-2 text-blue-900 font-bold mb-2 justify-end">
                            <FileText className="h-6 w-6" />
                            <span>PRESCRIPTION</span>
                        </div>
                        <p className="text-sm text-slate-500">Date: {new Date().toLocaleDateString()}</p>
                    </div>
                </header>

                {/* Patient Details */}
                <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                        <Label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Patient Name</Label>
                        <Input
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            className="border-0 border-b border-dashed border-slate-300 rounded-none px-0 focus-visible:ring-0 text-lg font-semibold placeholder:text-slate-200"
                            placeholder="Enter Name"
                        />
                    </div>
                    <div>
                        <Label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Age / Sex</Label>
                        <Input
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="border-0 border-b border-dashed border-slate-300 rounded-none px-0 focus-visible:ring-0 text-lg font-semibold placeholder:text-slate-200"
                            placeholder="e.g. 28 / Male"
                        />
                    </div>
                </div>

                {/* Diagnosis */}
                <div className="mb-10">
                    <Label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Diagnosis</Label>
                    <Input
                        value={diagnosis}
                        onChange={(e) => setDiagnosis(e.target.value)}
                        className="border-0 border-b border-dashed border-slate-300 rounded-none px-0 focus-visible:ring-0 text-xl font-bold text-blue-900 placeholder:text-slate-200"
                        placeholder="e.g. Viral Fever"
                    />
                </div>

                {/* Medicines Table */}
                <div className="mb-12">
                    <div className="flex items-center gap-2 mb-4 border-b border-black pb-2">
                        <h2 className="text-2xl font-bold font-serif italic text-blue-900">Rx</h2>
                    </div>

                    <div className="space-y-4">
                        {medicines.map((med, index) => (
                            <div key={med.id} className="grid grid-cols-12 gap-4 items-end group">
                                <span className="col-span-1 text-slate-400 font-mono pt-3">{index + 1}.</span>
                                <div className="col-span-5">
                                    <Input
                                        placeholder="Medicine Name"
                                        value={med.name}
                                        onChange={(e) => updateMedicine(med.id, "name", e.target.value)}
                                        className="border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 font-bold text-lg placeholder:text-slate-200"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <Input
                                        placeholder="Dose"
                                        value={med.dosage}
                                        onChange={(e) => updateMedicine(med.id, "dosage", e.target.value)}
                                        className="border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 text-sm placeholder:text-slate-200"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <Input
                                        placeholder="Freq"
                                        value={med.frequency}
                                        onChange={(e) => updateMedicine(med.id, "frequency", e.target.value)}
                                        className="border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 text-sm placeholder:text-slate-200"
                                    />
                                </div>
                                <div className="col-span-1">
                                    <Input
                                        placeholder="Dur"
                                        value={med.duration}
                                        onChange={(e) => updateMedicine(med.id, "duration", e.target.value)}
                                        className="border-0 border-b border-slate-200 rounded-none px-0 focus-visible:ring-0 text-sm placeholder:text-slate-200"
                                    />
                                </div>
                                <div className="col-span-1 flex justify-end">
                                    <Button variant="ghost" size="icon" onClick={() => removeMedicine(med.id)} className="opacity-0 group-hover:opacity-100 no-print text-red-400 hover:text-red-600">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Button onClick={addMedicine} variant="outline" size="sm" className="mt-6 no-print border-dashed border-slate-300 text-slate-500">
                        <Plus className="h-4 w-4 mr-2" /> Add Medicine
                    </Button>
                </div>

                {/* Advice */}
                <div className="mb-12 bg-slate-50 p-6 rounded-xl print:bg-transparent print:p-0">
                    <Label className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 block">Advice / Note</Label>
                    <Textarea
                        value={advice}
                        onChange={(e) => setAdvice(e.target.value)}
                        className="bg-transparent border-0 resize-none focus-visible:ring-0 p-0 text-base leading-relaxed h-32 placeholder:text-slate-200"
                        placeholder="Drink plenty of water. Take rest for 3 days."
                    />
                </div>

                {/* Footer Signature */}
                <div className="absolute bottom-12 right-12 text-center w-48">
                    <div className="h-20 border-b border-black mb-2"></div>
                    <p className="font-bold text-blue-900">{doctor?.name || "Doctor Signature"}</p>
                    <p className="text-xs text-slate-500">Signature</p>
                </div>
            </div>

            {/* Print Action Bar */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 no-print flex gap-4">
                <Button onClick={handleSave} disabled={loading} size="lg" className="rounded-full shadow-xl bg-teal-600 hover:bg-teal-700 text-white px-8 h-14">
                    {loading ? <Loader2 className="h-5 w-5 mr-2 animate-spin" /> : <Save className="h-5 w-5 mr-2" />}
                    Save Record
                </Button>
                <Button onClick={handlePrint} size="lg" className="rounded-full shadow-xl bg-blue-900 hover:bg-blue-800 text-white px-8 h-14">
                    <Printer className="h-5 w-5 mr-2" /> Print Prescription
                </Button>
            </div>
        </div>
    );
}

