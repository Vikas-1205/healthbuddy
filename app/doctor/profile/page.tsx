"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea"; // Assuming we might want a bio, but sticking to basics for now
import { api, Doctor } from "@/lib/api";
import { Save, User, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar"; // Assuming we want nav

export default function DoctorProfilePage() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<Partial<Doctor>>({
        name: "",
        specialty: "",
        experience: "",
        fee: "",
        bio: "",
        availability: { days: ["Mon", "Tue", "Wed", "Thu", "Fri"], hours: "09:00 AM - 05:00 PM" }
    });

    useEffect(() => {
        api.getDoctorProfile().then(data => {
            if (data) {
                setFormData(data);
            }
        });
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.updateDoctorProfile(formData);
            alert("Profile updated successfully!"); // Replace with toast if available
        } catch (error) {
            alert("Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white pb-20 font-sans selection:bg-zinc-800">
            {/* Simple Header for Doctor View */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-900 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/20">
                        DR
                    </div>
                    <h1 className="font-bold text-xl tracking-tight">Edit Profile</h1>
                </div>
            </header>

            <main className="max-w-xl mx-auto p-6 pt-24">
                <Card className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-8 rounded-3xl shadow-2xl">
                    <form onSubmit={handleSave} className="space-y-8">
                        <div className="flex flex-col items-center mb-8 gap-4">
                            <div className="relative group cursor-pointer">
                                <div className="h-28 w-28 rounded-full bg-zinc-800 flex items-center justify-center border-4 border-zinc-900 ring-2 ring-zinc-700 overflow-hidden shadow-2xl transition-transform transform group-hover:scale-105">
                                    <User className="h-12 w-12 text-zinc-500" />
                                </div>
                                <div className="absolute bottom-1 right-1 h-8 w-8 bg-blue-500 rounded-full border-4 border-zinc-900 flex items-center justify-center text-white">
                                    <h1 className="text-[10px] font-bold">+</h1>
                                </div>
                            </div>
                            <div className="text-center">
                                <h2 className="text-xl font-bold text-white">Dr. {formData.name || "Unknown"}</h2>
                                <p className="text-zinc-500 text-sm">Update your public details</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-zinc-400">Full Name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    placeholder="Dr. John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="bg-zinc-950/50 border-zinc-800 focus:border-blue-500/50 focus:ring-blue-500/20 rounded-xl h-11"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="specialty" className="text-zinc-400">Specialization</Label>
                                <Input
                                    id="specialty"
                                    name="specialty"
                                    placeholder="e.g. Cardiologist"
                                    value={formData.specialty}
                                    onChange={handleChange}
                                    required
                                    className="bg-zinc-950/50 border-zinc-800 rounded-xl h-11"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="experience" className="text-zinc-400">Experience</Label>
                                    <Input
                                        id="experience"
                                        name="experience"
                                        placeholder="e.g. 10 years"
                                        value={formData.experience}
                                        onChange={handleChange}
                                        className="bg-zinc-950/50 border-zinc-800 rounded-xl h-11"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="fee" className="text-zinc-400">Consultation Fee</Label>
                                    <Input
                                        id="fee"
                                        name="fee"
                                        placeholder="e.g. ₹500"
                                        value={formData.fee}
                                        onChange={handleChange}
                                        className="bg-zinc-950/50 border-zinc-800 rounded-xl h-11"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="bio" className="text-zinc-400">Bio</Label>
                                <Textarea
                                    id="bio"
                                    name="bio"
                                    placeholder="Tell patients about yourself..."
                                    value={formData.bio || ""}
                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                    className="min-h-[120px] bg-zinc-950/50 border-zinc-800 rounded-xl resize-none"
                                />
                            </div>

                            <div className="space-y-3 pt-2">
                                <Label className="text-zinc-400">Availability</Label>
                                <div className="flex flex-wrap gap-2">
                                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => (
                                        <button
                                            key={day}
                                            type="button"
                                            onClick={() => {
                                                const days = formData.availability?.days || [];
                                                const newDays = days.includes(day)
                                                    ? days.filter(d => d !== day)
                                                    : [...days, day];
                                                setFormData({
                                                    ...formData,
                                                    availability: {
                                                        ...formData.availability,
                                                        days: newDays,
                                                        hours: formData.availability?.hours || "09:00 AM - 05:00 PM"
                                                    }
                                                });
                                            }}
                                            className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 border ${formData.availability?.days?.includes(day)
                                                    ? "bg-white text-black border-white shadow-lg shadow-white/10 scale-105"
                                                    : "bg-zinc-900 text-zinc-500 border-zinc-800 hover:border-zinc-700 hover:text-zinc-400"
                                                }`}
                                        >
                                            {day}
                                        </button>
                                    ))}
                                </div>
                                <Input
                                    placeholder="e.g. 09:00 AM - 05:00 PM"
                                    value={formData.availability?.hours || ""}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        availability: {
                                            days: formData.availability?.days || [],
                                            hours: e.target.value
                                        }
                                    })}
                                    className="bg-zinc-950/50 border-zinc-800 rounded-xl h-11 mt-2"
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-white text-black hover:bg-zinc-200 h-12 rounded-xl font-bold text-md shadow-xl shadow-white/5 transition-all hover:scale-[1.02] active:scale-[0.98]"
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Save className="mr-2 h-5 w-5" />}
                            Save Changes
                        </Button>
                    </form>
                </Card>
            </main>
        </div>
    );
}
