import * as React from "react";
import { Input } from "@/components/atoms/Input";
import { FormField } from "@/components/molecules/FormField";
import { NavigationControls } from "@/components/molecules/NavigationControls";
import { useFormStore } from "@/lib/store/form-store";

export const StepName = () => {
    const { formData, updateData, nextStep, prevStep } = useFormStore();
    const [error, setError] = React.useState("");

    const handleNext = () => {
        if (!formData.fullName.trim()) {
            setError("Name is required");
            return;
        }
        nextStep();
    };

    return (
        <div className="w-full max-w-lg mx-auto animate-in slide-in-from-right-8 duration-300">
            <h2 className="text-2xl font-bold uppercase mb-8">01. Identification</h2>

            <FormField label="What is your name?" error={error}>
                <Input
                    value={formData.fullName}
                    onChange={(e) => {
                        updateData({ fullName: e.target.value });
                        setError("");
                    }}
                    placeholder="e.g. ALESSANDRO"
                    autoFocus
                />
            </FormField>

            <NavigationControls
                onBack={prevStep}
                onNext={handleNext}
                isNextDisabled={!formData.fullName.trim()}
            />
        </div>
    );
};
