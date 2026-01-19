"use client";

import { Button } from "@/components/ui/button";
import { Calendar, FileText, Video, RefreshCw, Loader2, Clock, MapPin, ChevronRight, Bell } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, Appointment } from "@/lib/api";
import { Navbar } from "@/components/navbar";

export default function DashboardPage() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [greeting, setGreeting] = useState("Good Morning");

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 18) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");
    }, []);

    const loadData = async () => {
        setLoading(true);
        const data = await api.getAppointments();
        setAppointments(data);
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const upcomingAppointment = appointments.find(a => a.status === 'Upcoming');

    return (
        <div className="min-h-screen bg-black pb-20 text-white">
            {/* Header */}
            <header className="bg-black/50 backdrop-blur-md border-b border-zinc-900 px-6 py-4 sticky top-0 z-10">
                <div className="max-w-md mx-auto flex items-center justify-between">
                    <div>
                        <p className="text-sm text-zinc-400 font-medium">{greeting}</p>
                        <h1 className="font-bold text-xl text-white">Vikas Gurjar</h1>
                    </div>
                    <div className="relative">
                        <div className="h-10 w-10 bg-zinc-900 rounded-full flex items-center justify-center text-white font-bold border border-zinc-800">
                            VK
                        </div>
                        <span className="absolute top-0 right-0 h-3 w-3 bg-emerald-500 rounded-full border-2 border-black"></span>
                    </div>
                </div>
            </header>

            <main className="p-6 space-y-8 max-w-md mx-auto">

                {/* Upcoming Appointment Card - True Black Style */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-bold text-lg text-white flex items-center gap-2">
                            <Clock className="h-5 w-5 text-zinc-100" />
                            Up Next
                        </h2>
                        <Button variant="ghost" size="sm" onClick={loadData} disabled={loading} className="text-zinc-400 hover:text-white hover:bg-zinc-900">
                            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                        </Button>
                    </div>

                    {loading ? (
                        <div className="h-48 bg-zinc-950 rounded-2xl flex items-center justify-center text-zinc-500 animate-pulse shadow-sm border border-zinc-900">
                            <Loader2 className="h-8 w-8 animate-spin text-white mr-2" />
                            <span>Syncing schedule...</span>
                        </div>
                    ) : upcomingAppointment ? (
                        <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-zinc-900/50 group border border-zinc-800">
                            {/* Card Background - Pure Black with subtle shine */}
                            <div className="absolute inset-0 bg-zinc-950 z-0" />
                            <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-800/20 rounded-full blur-3xl transform translate-x-10 -translate-y-10" />

                            <div className="relative z-10 p-6 text-white space-y-6">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <p className="text-zinc-400 font-medium text-sm uppercase tracking-wider">Appointment</p>
                                        <h3 className="text-2xl font-bold text-white">{upcomingAppointment.type}</h3>
                                    </div>
                                    <div className="h-12 w-12 bg-zinc-900/80 backdrop-blur-md rounded-2xl flex items-center justify-center border border-zinc-800">
                                        <Video className="h-6 w-6 text-white" />
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-full bg-zinc-900 flex items-center justify-center font-bold text-lg border border-zinc-800">
                                        {upcomingAppointment.doctor.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-lg">{upcomingAppointment.doctor}</p>
                                        <p className="text-zinc-400 text-sm">{upcomingAppointment.doctor_specialty || "Specialist"}</p>
                                    </div>
                                </div>

                                <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-zinc-800 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-zinc-900 rounded-lg">
                                            <Calendar className="h-5 w-5 text-zinc-200" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-zinc-500">Date & Time</p>
                                            <p className="font-semibold text-zinc-200">{upcomingAppointment.date}</p>
                                        </div>
                                    </div>
                                </div>

                                <Link href={`/meet/${upcomingAppointment.id}`} className="block">
                                    <Button className="w-full bg-white text-black hover:bg-zinc-200 font-bold h-12 rounded-xl shadow-lg transition-transform group-hover:scale-[1.02]">
                                        Join Video Call
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="h-48 bg-black border border-dashed border-zinc-800 rounded-3xl flex flex-col items-center justify-center text-center p-6 gap-3">
                            <div className="h-12 w-12 bg-zinc-900 rounded-full flex items-center justify-center">
                                <Calendar className="h-6 w-6 text-zinc-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-white">No upcoming visits</h3>
                                <p className="text-sm text-zinc-500">You're all caught up!</p>
                            </div>
                            <Link href="/search">
                                <Button className="rounded-full px-6 bg-white hover:bg-zinc-200 text-black border-0">Book New Appointment</Button>
                            </Link>
                        </div>
                    )}
                </section>

                {/* Quick Actions Grid */}
                <section>
                    <h2 className="font-bold text-lg text-white mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Link href="/dashboard/prescriptions" className="block">
                            <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl shadow-sm hover:border-zinc-700 transition-all cursor-pointer group h-full">
                                <div className="h-10 w-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
                                    <FileText className="h-5 w-5" />
                                </div>
                                <h3 className="font-semibold text-white">Prescriptions</h3>
                                <p className="text-xs text-zinc-500 mt-1">View your medicines</p>
                            </div>
                        </Link>

                        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl shadow-sm hover:border-zinc-700 transition-all cursor-pointer group">
                            <div className="h-10 w-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
                                <Video className="h-5 w-5" />
                            </div>
                            <h3 className="font-semibold text-white">Lab Reports</h3>
                            <p className="text-xs text-zinc-500 mt-1">Check test results</p>
                        </div>
                    </div>
                </section>

                {/* Past Appointments - Clean List */}
                <section className="bg-zinc-950 rounded-3xl border border-zinc-900 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
                        <h2 className="font-bold text-lg text-white">Recent History</h2>
                        <Button variant="link" className="text-zinc-400 h-auto p-0 hover:text-white">View All</Button>
                    </div>

                    <div className="divide-y divide-zinc-900">
                        {loading ? (
                            <div className="p-6 space-y-4">
                                <div className="h-16 bg-zinc-900 rounded-xl animate-pulse" />
                                <div className="h-16 bg-zinc-900 rounded-xl animate-pulse" />
                            </div>
                        ) : appointments.length > 0 ? (
                            appointments.map(apt => (
                                <div key={apt.id} className="p-4 hover:bg-zinc-900 transition-colors flex items-center justify-between group">
                                    <div className="flex gap-4 items-center">
                                        <div className="h-12 w-12 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-500 font-bold group-hover:bg-white group-hover:text-black transition-all">
                                            {apt.doctor.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white">{apt.doctor}</p>
                                            <p className="text-xs text-zinc-500 font-medium bg-zinc-900 px-2 py-0.5 rounded-full w-fit mt-1">
                                                {apt.doctor_specialty}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-semibold text-zinc-300">{apt.date.split(',')[0]}</p>
                                        <ChevronRight className="h-4 w-4 text-zinc-600 ml-auto mt-1" />
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-8 text-center text-zinc-600">
                                <p>No recent appointments found.</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
