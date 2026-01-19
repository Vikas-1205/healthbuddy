import Link from "next/link";
import { Star, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/components/language-provider";

interface Doctor {
    id: number | string;
    name: string;
    specialty: string;
    location?: string;
    experience: string;
    rating?: number;
    reviews?: number;
    fee: number | string;
    availableToday?: boolean;
    image_url?: string; // Add support for api generic image_url
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
    const { t } = useTranslation();

    return (
        <div className="glass-card rounded-xl p-4 flex flex-col sm:flex-row gap-4">
            {/* Avatar Placeholder - In real app use Next Image */}
            <div className="h-24 w-24 rounded-full bg-muted flex-shrink-0 mx-auto sm:mx-0 shadow-inner" />

            <div className="flex-1 text-center sm:text-left space-y-2">
                <div>
                    <h3 className="font-bold text-lg text-foreground">{doctor.name}</h3>
                    <p className="text-primary font-medium text-sm">{doctor.specialty}</p>
                </div>

                <div className="flex items-center justify-center sm:justify-start gap-1 text-sm text-yellow-600 font-semibold">
                    <Star className="h-4 w-4 fill-current" />
                    <span>{doctor.rating || 4.5}</span>
                    <span className="text-muted-foreground font-normal">({doctor.reviews || 0} {t('doctor.reviews')})</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-x-4 gap-y-1 text-sm text-muted-foreground items-center sm:items-start">
                    <div className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {doctor.location || "Online"}
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {doctor.experience} exp
                    </div>
                </div>
            </div>

            <div className="flex flex-col justify-between items-center sm:items-end gap-3 border-t sm:border-t-0 pt-4 sm:pt-0 mt-2 sm:mt-0">
                <div className="text-right">
                    <span className="text-xs text-muted-foreground">{t('doctor.fee')}</span>
                    <p className="font-bold text-lg">
                        {typeof doctor.fee === 'string' && doctor.fee.includes('$')
                            ? `₹${parseInt(doctor.fee.replace('$', '')) * 83}` // Rough conversion or just replace symbol? Let's just swap symbol for now as per user request context usually implies local pricing.
                            : doctor.fee.toString().startsWith('₹') ? doctor.fee : `₹${doctor.fee}`
                        }
                    </p>
                </div>
                <div className="space-y-2 w-full sm:w-auto mt-2 sm:mt-0">
                    {doctor.availableToday && (
                        <p className="text-xs text-center sm:text-right text-green-600 font-medium flex items-center justify-center sm:justify-end gap-1">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            {t('doctor.available')}
                        </p>
                    )}
                    <Link href={`/book/${doctor.id}`} className="block">
                        <Button className="w-full sm:w-auto bg-black text-white hover:bg-zinc-800 rounded-full px-6 shadow-md transition-transform hover:scale-105 active:scale-95">
                            Book Appointment
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
