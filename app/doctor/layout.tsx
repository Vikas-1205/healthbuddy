import { DoctorSidebar } from "@/components/doctor-sidebar";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DoctorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-slate-50">
            <DoctorSidebar />

            {/* Mobile Header */}
            <div className="md:hidden flex items-center justify-between p-4 bg-slate-900 text-white sticky top-0 z-50">
                <span className="font-bold">HealthBuddy Doc</span>
                <Button variant="ghost" size="icon"><Menu className="h-6 w-6" /></Button>
            </div>

            <main className="md:pl-64 min-h-screen">
                {children}
            </main>
        </div>
    );
}
