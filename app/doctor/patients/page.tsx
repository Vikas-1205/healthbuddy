"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Phone, Mail, Calendar, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { api, Appointment } from "@/lib/api";

export default function DoctorPatientsPage() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        api.getDoctorAppointments().then(data => {
            setAppointments(data);
            setLoading(false);
        });
    }, []);

    // Group unique patients
    const patients = Array.from(new Set(appointments.map(a => a.patient_id)))
        .map(id => {
            const apt = appointments.find(a => a.patient_id === id);
            return {
                id: id,
                name: apt?.patient_name || "Unknown Patient",
                lastVisit: apt?.date || "No recent visit",
                phone: "+91 98765 43210", // Mock
                email: "patient@example.com", // Mock
                totalVisits: appointments.filter(a => a.patient_id === id).length
            };
        })
        .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Patients</h1>
                    <p className="text-slate-500">Manage your patient records</p>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                    placeholder="Search patients by name..."
                    className="pl-10 bg-white border-slate-200"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <div className="col-span-3 text-center py-12 text-slate-400">Loading patients...</div>
                ) : patients.length === 0 ? (
                    <div className="col-span-3 text-center py-12 text-slate-400">No patients found.</div>
                ) : (
                    patients.map((patient) => (
                        <Card key={patient.id} className="p-6 space-y-4 hover:shadow-md transition-shadow border-slate-200">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                                        {patient.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">{patient.name}</h3>
                                        <p className="text-xs text-slate-500">ID: {patient.id.slice(0, 8)}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2 pt-2 border-t border-slate-100">
                                <div className="flex items-center text-sm text-slate-600">
                                    <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                                    Last Visit: <span className="ml-auto font-medium">{patient.lastVisit}</span>
                                </div>
                                <div className="flex items-center text-sm text-slate-600">
                                    <User className="h-4 w-4 mr-2 text-slate-400" />
                                    Visits: <span className="ml-auto font-medium">{patient.totalVisits}</span>
                                </div>
                            </div>

                            <div className="pt-2 flex gap-2">
                                <Button variant="outline" className="flex-1 text-slate-600 border-slate-200">
                                    History
                                </Button>
                                <Button variant="outline" className="flex-1 text-blue-600 border-blue-200 bg-blue-50">
                                    Message
                                </Button>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
