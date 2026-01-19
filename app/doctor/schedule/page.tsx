"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function DoctorSchedulePage() {
    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Schedule</h1>
                    <p className="text-slate-500">Manage your availability and upcoming slots</p>
                </div>
                <Link href="/doctor/profile">
                    <Button>
                        Edit Availability <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6">
                <Card className="p-8 text-center space-y-4 border-dashed border-2 border-slate-200 bg-slate-50/50">
                    <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                        <Calendar className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900">Calendar View Coming Soon</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        We are building a comprehensive calendar to view your weekly and monthly schedule.
                        For now, you can manage your master availability in your profile.
                    </p>
                    <Link href="/doctor/profile">
                        <Button variant="outline" className="mt-4">
                            Go to Availability Settings
                        </Button>
                    </Link>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-50 pointer-events-none grayscale">
                    {/* Mock Calendar UI for visual filler */}
                    <Card className="p-6 min-h-[300px] border-slate-200">
                        <div className="flex justify-between mb-6">
                            <span className="font-bold">Monday</span>
                            <span className="text-sm bg-green-100 text-green-700 px-2 py-0.5 rounded">09:00 - 17:00</span>
                        </div>
                        <div className="space-y-3">
                            <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500 text-sm">
                                <p className="font-bold text-blue-900">09:30 AM - Consultation</p>
                                <p className="text-blue-700">Sarah M.</p>
                            </div>
                            <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500 text-sm">
                                <p className="font-bold text-blue-900">11:00 AM - Checkup</p>
                                <p className="text-blue-700">John D.</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6 min-h-[300px] border-slate-200">
                        <div className="flex justify-between mb-6">
                            <span className="font-bold">Tuesday</span>
                            <span className="text-sm bg-green-100 text-green-700 px-2 py-0.5 rounded">09:00 - 17:00</span>
                        </div>
                        <div className="space-y-3">
                            <div className="bg-purple-50 p-3 rounded-lg border-l-4 border-purple-500 text-sm">
                                <p className="font-bold text-purple-900">02:00 PM - Surgery Consult</p>
                                <p className="text-purple-700">Mike R.</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
