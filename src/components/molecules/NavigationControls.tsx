import * as React from "react";
import { Button } from "@/components/atoms/Button";

interface NavigationControlsProps {
    onBack?: () => void;
    onNext?: () => void;
    isNextDisabled?: boolean;
    backLabel?: string;
    nextLabel?: string;
    showBack?: boolean;
}

const NavigationControls = ({
    onBack,
    onNext,
    isNextDisabled,
    backLabel = "BACK",
    nextLabel = "NEXT",
    showBack = true,
}: NavigationControlsProps) => {
    return (
        <div className="flex justify-between items-center w-full pt-8 border-t-2 border-secondary mt-12">
            <div className="w-1/3">
                {showBack && onBack && (
                    <Button variant="ghost" onClick={onBack} className="pl-0 hover:bg-transparent hover:underline">
                        ← {backLabel}
                    </Button>
                )}
            </div>
            <div className="w-1/3 flex justify-end">
                {onNext && (
                    <Button onClick={onNext} disabled={isNextDisabled}>
                        {nextLabel}
                    </Button>
                )}
            </div>
        </div>
    );
};

export { NavigationControls };
