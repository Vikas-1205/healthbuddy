import { cn } from "@/lib/utils";

interface TimeSlot {
    time: string;
    period: string;
}

interface TimeSlotsProps {
    slots: TimeSlot[];
    selectedSlot: string | null;
    onSelect: (time: string) => void;
}

export function TimeSlots({ slots, selectedSlot, onSelect }: TimeSlotsProps) {
    // Group slots by period
    const groupedSlots = slots.reduce((acc, slot) => {
        if (!acc[slot.period]) acc[slot.period] = [];
        acc[slot.period].push(slot);
        return acc;
    }, {} as Record<string, TimeSlot[]>);

    if (slots.length === 0) {
        return <p className="text-muted-foreground text-center py-8">No slots available for this date.</p>
    }

    return (
        <div className="space-y-6">
            {Object.entries(groupedSlots).map(([period, periodSlots]) => (
                <div key={period}>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">{period}</h4>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {periodSlots.map((slot) => (
                            <button
                                key={slot.time}
                                onClick={() => onSelect(slot.time)}
                                className={cn(
                                    "py-2 px-3 rounded-lg border text-sm font-medium transition-all hover:border-primary hover:text-primary",
                                    selectedSlot === slot.time
                                        ? "bg-primary text-white border-primary hover:bg-primary hover:text-white ring-2 ring-offset-2 ring-primary"
                                        : "bg-background text-foreground"
                                )}
                            >
                                {slot.time}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
