import * as React from "react";
import { Label } from "@/components/atoms/Label";
import { cn } from "@/lib/utils";

interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
    label: string;
    error?: string;
    children: React.ReactNode;
}

const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
    ({ label, error, children, className, ...props }, ref) => {
        return (
            <div ref={ref} className={cn("flex flex-col mb-8", className)} {...props}>
                <Label className="mb-2">{label}</Label>
                {children}
                {error && (
                    <span className="text-primary text-xs font-mono mt-1 uppercase tracking-wider">
                        [Error: {error}]
                    </span>
                )}
            </div>
        );
    }
);
FormField.displayName = "FormField";

export { FormField };
