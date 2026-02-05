import * as React from "react";
import { cn } from "@/lib/utils";

interface SliderProps {
    value: number;
    min: number;
    max: number;
    onChange: (value: number) => void;
    className?: string;
}

const Slider = ({ value, min, max, onChange, className }: SliderProps) => {
    // Calculate percentage for the custom cursor
    const percentage = ((value - min) / (max - min)) * 100;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(Number(e.target.value));
    };

    return (
        <div className={cn("relative w-full h-12 flex items-center", className)}>
            {/* Track */}
            <div className="absolute w-full h-4 bg-secondary" />

            {/* Input (Hidden but functional) */}
            <input
                type="range"
                min={min}
                max={max}
                value={value}
                onChange={handleChange}
                className="absolute w-full h-full opacity-0 cursor-pointer z-20"
            />

            {/* Custom Thumb / Indicator */}
            <div
                className="absolute h-8 w-4 bg-primary border-2 border-secondary z-10 pointer-events-none transition-all duration-75 ease-out"
                style={{ left: `calc(${percentage}% - 16px)` }} // simple centering adjustment
            />

            {/* Ticks or Labels could go here */}
            <div className="absolute -bottom-6 w-full flex justify-between font-mono text-xs text-secondary">
                <span>{min}</span>
                <span>{max}</span>
            </div>
        </div>
    );
};

export { Slider };
