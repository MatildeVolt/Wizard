import * as React from "react";
import { Button } from "@/components/atoms/Button";
import { useFormStore } from "@/lib/store/form-store";

export const StepSummary = () => {
    const { formData, resetForm } = useFormStore();

    const handleDownload = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(formData, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "vibe_application.json");
        document.body.appendChild(downloadAnchorNode); // required for firefox
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    };

    return (
        <div className="w-full max-w-lg mx-auto animate-in fade-in duration-500 text-center">
            <h2 className="text-4xl font-black uppercase mb-4">You are ready</h2>
            <p className="text-xl mb-12">The Workshop awaits, {formData.fullName}.</p>

            <div className="border-2 border-secondary p-8 mb-12 text-left bg-secondary text-background font-mono text-sm leading-relaxed">
                <p>ID: <span className="font-bold">{formData.fullName.toUpperCase()}</span></p>
                <p>ROLE: <span className="font-bold">{formData.role?.toUpperCase()}</span></p>
                <p>EXP: <span className="font-bold">{formData.experienceYears} YEARS</span></p>
                <p className="mt-4 border-t border-background/50 pt-4 text-success">STATUS: APPROVED / PUBLISHED</p>
            </div>

            <div className="flex flex-col gap-4">
                <Button onClick={handleDownload} variant="primary" size="lg">
                    Download Ticket
                </Button>
                <Button onClick={resetForm} variant="ghost">
                    Reset System
                </Button>
            </div>
        </div>
    );
};
