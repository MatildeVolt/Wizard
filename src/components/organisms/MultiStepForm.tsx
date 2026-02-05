"use client";

import { useFormStore } from "@/lib/store/form-store";
import { StepAuth } from "@/components/organisms/StepAuth";
import { StepName } from "@/components/organisms/StepName";
import { StepRole } from "@/components/organisms/StepRole";
import { StepExperience } from "@/components/organisms/StepExperience";
import { StepSummary } from "@/components/organisms/StepSummary";

export const MultiStepForm = () => {
    const { currentStep } = useFormStore();

    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return <StepAuth />;
            case 1:
                return <StepName />;
            case 2:
                return <StepRole />;
            case 3:
                return <StepExperience />;
            case 4:
                return <StepSummary />;
            default:
                return <StepAuth />;
        }
    };

    return (
        <div className="w-full min-h-[60vh] flex flex-col justify-center">
            {renderStep()}

            {/* Progress Indicator (Brutalist style) - Hidden on Auth and Summary */}
            {currentStep > 0 && currentStep < 4 && (
                <div className="fixed top-8 right-8 font-mono font-bold text-xl mix-blend-difference text-white pointer-events-none">
                    0{currentStep} / 03
                </div>
            )}
        </div>
    );
};
