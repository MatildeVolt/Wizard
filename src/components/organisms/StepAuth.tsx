import * as React from "react";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { FormField } from "@/components/molecules/FormField";
import { useFormStore } from "@/lib/store/form-store";

export const StepAuth = () => {
    const { nextStep } = useFormStore();
    const [code, setCode] = React.useState("");
    const [error, setError] = React.useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (code.toUpperCase() === "VIBE" || code.length > 0) {
            nextStep();
        } else {
            setError("INVALID ACCESS CODE");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] w-full max-w-md mx-auto animate-in fade-in duration-500">
            <h1 className="text-4xl font-black uppercase mb-8 text-center tracking-tighter border-b-4 border-primary pb-4">
                The Workshop
            </h1>

            <form onSubmit={handleLogin} className="w-full flex flex-col gap-6">
                <FormField label="Access Code" error={error}>
                    <Input
                        placeholder="ENTER 'VIBE'"
                        value={code}
                        onChange={(e) => {
                            setCode(e.target.value);
                            setError(""); // clear error on type
                        }}
                        autoFocus
                    />
                </FormField>

                <Button type="submit" size="lg" className="w-full">
                    Enter System
                </Button>
            </form>
        </div>
    );
};
