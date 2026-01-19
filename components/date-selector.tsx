import { addDays, format, isSameDay, startOfToday } from "date-fns";
import { cn } from "@/lib/utils";

interface DateSelectorProps {
    selectedDate: Date | null;
    onSelect: (date: Date) => void;
}

export function DateSelector({ selectedDate, onSelect }: DateSelectorProps) {
    const today = startOfToday();
    const next7Days = Array.from({ length: 7 }).map((_, i) => addDays(today, i));

    return (
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
            {next7Days.map((date) => {
                const isSelected = selectedDate && isSameDay(date, selectedDate);
                return (
                    <button
                        key={date.toString()}
                        onClick={() => onSelect(date)}
                        className={cn(
                            "flex flex-col items-center justify-center min-w-[4.5rem] py-3 px-2 rounded-2xl border transition-all",
                            isSelected
                                ? "bg-primary text-primary-foreground border-primary shadow-md transform scale-105"
                                : "bg-card hover:bg-muted text-card-foreground"
                        )}
                    >
                        <span className="text-xs font-medium uppercase opacity-80">
                            {format(date, "EEE")}
                        </span>
                        <span className="text-xl font-bold">
                            {format(date, "d")}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
