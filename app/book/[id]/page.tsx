"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { api, Doctor } from "@/lib/api";
import { getSlotsForDoctor } from "@/lib/data";
import { DateSelector } from "@/components/date-selector";
import { TimeSlots } from "@/components/time-slots";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, MapPin, Loader2, AlertCircle, Heart } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

export default function BookingPage() {
    const params = useParams();
    const router = useRouter();
    // ID can be string (UUID) or number (Legacy Mock)
    const doctorId = params?.id as string;

    const [doctor, setDoctor] = useState<Doctor | null>(null);
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);

    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [isBooked, setIsBooked] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (doctorId) {
            api.getDoctorById(doctorId).then(data => {
                setDoctor(data);
                setLoading(false);
            });
        }
    }, [doctorId]);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-black text-white"><Loader2 className="animate-spin" /></div>;
    }

    if (!doctor) {
        return <div className="p-8 text-center text-white bg-black min-h-screen">Doctor not found</div>;
    }

    // Mock slots for now
    const slots = selectedDate ? ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"] : [];

    const handleBooking = async () => {
        setBooking(true);
        setError("");

        try {
            if (!selectedDate || !selectedSlot) return;

            // Combine date and time
            const appointmentDate = new Date(selectedDate);
            const [time, period] = selectedSlot.split(' ');
            let [hours, minutes] = time.split(':').map(Number);
            if (period === 'PM' && hours !== 12) hours += 12;
            if (period === 'AM' && hours === 12) hours = 0;
            appointmentDate.setHours(hours, minutes);

            await api.createAppointment({
                doctor_id: doctor.id,
                date: appointmentDate,
                type: 'Video'
            });

            setIsBooked(true);
            setTimeout(() => {
                router.push("/dashboard");
            }, 2000);
        } catch (err: any) {
            console.error(err);
            if (err.message === "User not authenticated") {
                setError("Please login to book an appointment.");
            } else if (err.message && err.message.includes("foreign key constraint")) {
                setError("Profile missing. Please contact support or sign up again.");
            } else {
                setError(err.message || "Failed to book. Please try again.");
            }
            setBooking(false);
        }
    };

    if (isBooked) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-zinc-950 text-center space-y-4 text-white">
                <div className="h-20 w-20 bg-green-900/30 rounded-full flex items-center justify-center text-green-500 animate-in zoom-in duration-300">
                    <CheckCircle2 className="h-10 w-10" />
                </div>
                <h1 className="text-2xl font-bold text-white">Booking Confirmed!</h1>
                <p className="text-zinc-400 max-w-xs mx-auto">
                    Your appointment with {doctor.name} has been scheduled for {selectedDate && format(selectedDate, "MMMM d")} at {selectedSlot}.
                </p>
                <p className="text-sm text-zinc-500">Redirecting to dashboard...</p>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-black text-white pb-24">
            <header className="px-4 py-4 flex items-center justify-between border-b border-zinc-900 sticky top-0 bg-black/80 backdrop-blur z-10">
                <div className="flex items-center gap-4">
                    <Link href="/search">
                        <Button variant="ghost" size="icon" className="rounded-full text-white hover:bg-zinc-900">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <span className="font-semibold text-lg">Select Slot</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-xl text-primary">
                    <Heart className="h-6 w-6 fill-current text-primary" />
                    <span className="hidden sm:inline">HealthBuddy</span>
                </div>
            </header>

            <main className="max-w-xl mx-auto p-4 space-y-8">
                {/* Doctor Summary */}
                <div className="flex gap-4 items-center bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
                    <div className="h-16 w-16 rounded-xl bg-zinc-800 flex items-center justify-center text-2xl font-bold flex-shrink-0">
                        {/* Image or Initials */}
                        {doctor.image_url ? (
                            <img src={doctor.image_url} alt={doctor.name} className="h-full w-full object-cover rounded-xl" />
                        ) : (
                            doctor.name.charAt(0)
                        )}
                    </div>
                    <div>
                        <h1 className="font-bold text-lg">{doctor.name}</h1>
                        <p className="text-blue-400 text-sm font-medium">{doctor.specialty}</p>
                        <div className="flex items-center gap-1 text-xs text-zinc-500 mt-1">
                            {doctor.experience} Exp • {doctor.fee}
                        </div>
                    </div>
                </div>

                {/* Date Selection */}
                <section>
                    <h3 className="font-semibold text-lg mb-4 text-zinc-300">Day</h3>
                    {/* Note: Ensure DateSelector supports dark mode or verify it looks good */}
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
                        <DateSelector selectedDate={selectedDate} onSelect={setSelectedDate} />
                    </div>
                </section>

                {/* Time Selection */}
                <section>
                    <h3 className="font-semibold text-lg mb-4 text-zinc-300">Time</h3>
                    <div className="grid grid-cols-3 gap-3">
                        {slots.map((slot) => (
                            <Button
                                key={slot}
                                variant={selectedSlot === slot ? "default" : "outline"}
                                className={`rounded-xl border-zinc-800 ${selectedSlot === slot ? 'bg-white text-black hover:bg-zinc-200' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}
                                onClick={() => setSelectedSlot(slot)}
                            >
                                {slot}
                            </Button>
                        ))}
                    </div>
                </section>

                {error && (
                    <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-xl text-red-400 flex items-center gap-2">
                        <AlertCircle className="h-5 w-5" />
                        {error}
                    </div>
                )}
            </main>

            {/* Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-4 border-t border-zinc-900 bg-black flex items-center justify-between max-w-xl mx-auto w-full">
                <div>
                    <p className="text-xs text-zinc-500">Consultation Fee</p>
                    <p className="font-bold text-xl text-white">₹{doctor.fee.replace('$', '')}</p>
                </div>
                <Button
                    size="lg"
                    disabled={!selectedDate || !selectedSlot || booking}
                    onClick={handleBooking}
                    className="px-8 rounded-xl bg-white text-black hover:bg-zinc-200"
                >
                    {booking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Confirm Booking
                </Button>
            </div>
        </div>
    );
}
