"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Clock, Video, CalendarCheck, MoreVertical, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import { useEffect, useState } from "react";
import { api, Appointment } from "@/lib/api";

const stats = [
    { label: "Total Patients", value: "1,248", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { label: "Appointments", value: "8", icon: CalendarCheck, color: "text-green-600", bg: "bg-green-100" },
    { label: "Consultation Hours", value: "6.5h", icon: Clock, color: "text-purple-600", bg: "bg-purple-100" },
];

export default function DoctorDashboard() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSchedule = async () => {
            setLoading(true);
            const data = await api.getDoctorAppointments();
            setAppointments(data);
            setLoading(false);
        };
        fetchSchedule();
    }, []);

    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
                    <p className="text-slate-500">Welcome back, Dr. Sharma.</p>
                </div>
                <Button>
                    Today's Schedule <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <StaggerItem key={stat.label}>
                        <Card className="p-6 flex items-center justify-between shadow-sm border-slate-200">
                            <div>
                                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                                <p className="text-3xl font-bold mt-2 text-slate-900">{stat.value}</p>
                            </div>
                            <div className={`h-12 w-12 rounded-full flex items-center justify-center ${stat.bg}`}>
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                        </Card>
                    </StaggerItem>
                ))}
            </StaggerContainer>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Schedule */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-slate-900">Today's Appointments</h2>
                        <Button variant="ghost" size="sm" className="text-blue-600">View All</Button>
                    </div>

                    <Card className="border-slate-200 shadow-sm overflow-hidden min-h-[300px]">
                        {loading ? (
                            <div className="flex items-center justify-center h-full text-slate-400">
                                <Loader2 className="h-8 w-8 animate-spin mr-2" /> Loading schedule...
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100">
                                {appointments.map((apt) => (
                                    <div key={apt.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50 transition-colors gap-4">
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm font-mono font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">{apt.date.split(',')[1] || apt.date}</span>
                                            <div className={`h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold flex-shrink-0`}>
                                                {apt.patient_name ? apt.patient_name.charAt(0) : 'P'}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-900">{apt.patient_name || "Patient"}</p>
                                                <p className="text-xs text-slate-500">{apt.type}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            {apt.status === "Live Now" || apt.status === "Upcoming" ? (
                                                <Link href="/meet/doc-call-1">
                                                    <Button size="sm" className={apt.status === "Live Now" ? "bg-green-600 hover:bg-green-700 text-white animate-pulse" : ""}>
                                                        <Video className="h-3.5 w-3.5 mr-2" /> Join Call
                                                    </Button>
                                                </Link>
                                            ) : (
                                                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${apt.status === "Completed" ? "bg-slate-100 text-slate-600" : "bg-blue-50 text-blue-600"
                                                    }`}>
                                                    {apt.status}
                                                </span>
                                            )}
                                            <Button variant="ghost" size="icon" className="text-slate-400">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                {appointments.length === 0 && (
                                    <div className="text-center py-10 text-slate-500">No appointments found.</div>
                                )}
                            </div>
                        )}
                    </Card>
                </div>

                {/* Side Panel */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-900">Quick Actions</h2>
                    <Card className="p-4 space-y-3 border-slate-200 shadow-sm">
                        <Button variant="outline" className="w-full justify-start h-auto py-3">
                            <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3"><Users className="h-5 w-5" /></span>
                            <div className="text-left">
                                <p className="font-semibold text-slate-900">New Patient</p>
                                <p className="text-xs text-slate-500">Register walk-in</p>
                            </div>
                        </Button>
                        <Button variant="outline" className="w-full justify-start h-auto py-3">
                            <span className="bg-purple-100 text-purple-600 p-2 rounded-lg mr-3"><CalendarCheck className="h-5 w-5" /></span>
                            <div className="text-left">
                                <p className="font-semibold text-slate-900">Block Schedule</p>
                                <p className="text-xs text-slate-500">Manage time off</p>
                            </div>
                        </Button>
                    </Card>
                </div>
            </div>
        </div>
    );
}
