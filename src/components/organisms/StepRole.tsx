import * as React from "react";
import { RadioCard } from "@/components/atoms/RadioCard";
import { FormField } from "@/components/molecules/FormField";
import { NavigationControls } from "@/components/molecules/NavigationControls";
import { useFormStore } from "@/lib/store/form-store";
import { ROLES } from "@/lib/types/form";

export const StepRole = () => {
    const { formData, updateData, nextStep, prevStep } = useFormStore();

    return (
        <div className="w-full max-w-2xl mx-auto animate-in slide-in-from-right-8 duration-300">
            <h2 className="text-2xl font-bold uppercase mb-8">02. Class Selection</h2>

            <FormField label="Select your role">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {ROLES.map((role) => (
                        <RadioCard
                            key={role}
                            label={role}
                            name="role"
                            value={role}
                            checked={formData.role === role}
                            onChange={() => updateData({ role })}
                        />
                    ))}
                </div>
            </FormField>

            <NavigationControls
                onBack={prevStep}
                onNext={nextStep}
                isNextDisabled={!formData.role}
            />
        </div>
    );
};
