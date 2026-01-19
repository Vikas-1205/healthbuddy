"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Bell, Shield, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import Link from "next/link";

const settingsItems = [
    {
        title: "Profile Settings",
        description: "Update your bio, specialty, and fees",
        icon: User,
        href: "/doctor/profile",
        color: "text-blue-600",
        bg: "bg-blue-100"
    },
    {
        title: "Notifications",
        description: "Manage email and SMS alerts",
        icon: Bell,
        href: "#",
        color: "text-purple-600",
        bg: "bg-purple-100"
    },
    {
        title: "Security & Privacy",
        description: "Change password and privacy settings",
        icon: Shield,
        href: "#",
        color: "text-green-600",
        bg: "bg-green-100"
    },
    {
        title: "Help & Support",
        description: "Contact support or view FAQs",
        icon: HelpCircle,
        href: "#",
        color: "text-orange-600",
        bg: "bg-orange-100"
    }
];

export default function DoctorSettingsPage() {
    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h1>
                    <p className="text-slate-500">Manage your account preferences</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {settingsItems.map((item) => (
                    <Link key={item.title} href={item.href}>
                        <Card className="p-6 flex items-center justify-between hover:shadow-md transition-all border-slate-200 group">
                            <div className="flex items-center gap-4">
                                <div className={`h-12 w-12 rounded-full ${item.bg} flex items-center justify-center`}>
                                    <item.icon className={`h-6 w-6 ${item.color}`} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                                    <p className="text-sm text-slate-500">{item.description}</p>
                                </div>
                            </div>
                            <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-slate-400" />
                        </Card>
                    </Link>
                ))}
            </div>

            <div className="pt-8 border-t border-slate-200">
                <Link href="/">
                    <Button variant="destructive" className="w-full md:w-auto">
                        <LogOut className="mr-2 h-4 w-4" /> Sign Out
                    </Button>
                </Link>
            </div>
        </div>
    );
}
