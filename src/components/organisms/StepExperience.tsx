import * as React from "react";
import { Slider } from "@/components/atoms/Slider";
import { FormField } from "@/components/molecules/FormField";
import { NavigationControls } from "@/components/molecules/NavigationControls";
import { useFormStore } from "@/lib/store/form-store";

export const StepExperience = () => {
    const { formData, updateData, nextStep, prevStep } = useFormStore();

    return (
        <div className="w-full max-w-lg mx-auto animate-in slide-in-from-right-8 duration-300">
            <h2 className="text-2xl font-bold uppercase mb-8">03. Calibration</h2>

            <FormField label="Years of Vibe Coding Experience">
                <div className="py-8">
                    <Slider
                        min={0}
                        max={5}
                        value={formData.experienceYears}
                        onChange={(val) => updateData({ experienceYears: val })}
                    />
                </div>
                <div className="text-center font-mono mt-8 text-6xl font-bold">
                    {formData.experienceYears} <span className="text-sm align-top text-gray-500">YRS</span>
                </div>
            </FormField>

            <NavigationControls
                onBack={prevStep}
                onNext={nextStep}
                nextLabel="FINALIZE"
            />
        </div>
    );
};
