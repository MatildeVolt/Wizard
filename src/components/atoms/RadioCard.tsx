import * as React from "react";
import { cn } from "@/lib/utils";

export interface RadioCardProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const RadioCard = React.forwardRef<HTMLInputElement, RadioCardProps>(
    ({ className, label, checked, ...props }, ref) => {
        return (
            <label
                className={cn(
                    "cursor-pointer relative flex items-center justify-center border-2 border-secondary p-4 h-32 transition-all hover:bg-secondary/5",
                    checked ? "bg-primary border-primary text-secondary" : "bg-background text-secondary",
                    className
                )}
            >
                <input
                    type="radio"
                    className="peer sr-only"
                    ref={ref}
                    checked={checked}
                    {...props}
                />
                <span className={cn(
                    "text-lg font-bold uppercase",
                    checked ? "text-white" : "text-secondary"
                )}>
                    {label}
                </span>
                {/* Brutalist mark for selection */}
                {checked && (
                    <div className="absolute top-2 right-2 w-3 h-3 bg-white" />
                )}
            </label>
        );
    }
);
RadioCard.displayName = "RadioCard";

export { RadioCard };
