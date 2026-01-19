"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Calendar, Settings, LogOut, Heart, FileText } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { api, Doctor } from "@/lib/api";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/doctor/dashboard" },
    { icon: Users, label: "My Patients", href: "/doctor/patients" },
    { icon: Calendar, label: "Schedule", href: "/doctor/schedule" },
    { icon: FileText, label: "Prescriptions", href: "/doctor/prescriptions" }, // Added
    { icon: Settings, label: "Settings", href: "/doctor/settings" },
];

export function DoctorSidebar() {
    const pathname = usePathname();
    const [doctor, setDoctor] = useState<Doctor | null>(null);

    useEffect(() => {
        api.getDoctorProfile().then(data => {
            if (data) {
                setDoctor(data);
            }
        });
    }, []);

    const doctorName = doctor?.name ? (doctor.name.startsWith("Dr.") ? doctor.name : `Dr. ${doctor.name}`) : "Dr. Loading...";

    return (
        <div className="h-screen w-64 bg-slate-900 text-white flex flex-col border-r border-slate-800 hidden md:flex fixed left-0 top-0">
            <div className="p-6 flex items-center gap-2 font-bold text-xl text-blue-400">
                <Heart className="h-6 w-6 fill-current" />
                <span>HealthBuddy</span>
                <span className="text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">DOC</span>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href}>
                            <div className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            )}>
                                <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400 group-hover:text-white")} />
                                <span className="font-medium">{item.label}</span>
                            </div>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 px-4 py-3 mb-2">
                    <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold border border-blue-500/30">
                        {doctor?.name ? doctor.name.replace("Dr. ", "").charAt(0) : "D"}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-semibold truncate">{doctorName}</p>
                        <p className="text-xs text-slate-500 truncate">{doctor?.specialty || "Loading..."}</p>
                    </div>
                </div>
                <Link href="/">
                    <Button variant="ghost" className="w-full justify-start gap-2 text-red-400 hover:text-red-300 hover:bg-red-950/30">
                        <LogOut className="h-4 w-4" /> Sign Out
                    </Button>
                </Link>
            </div>
        </div>
    );
}
