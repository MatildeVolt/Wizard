import { create } from 'zustand';
import { UserFormData, INITIAL_DATA } from '@/lib/types/form';

interface FormState {
    currentStep: number;
    formData: UserFormData;
    setStep: (step: number) => void;
    updateData: (data: Partial<UserFormData>) => void;
    resetForm: () => void;
    nextStep: () => void;
    prevStep: () => void;
}

export const useFormStore = create<FormState>((set) => ({
    currentStep: 0,
    formData: INITIAL_DATA,
    setStep: (step) => set({ currentStep: step }),
    updateData: (data) =>
        set((state) => ({ formData: { ...state.formData, ...data } })),
    resetForm: () => set({ currentStep: 0, formData: INITIAL_DATA }),
    nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
    prevStep: () =>
        set((state) => ({
            currentStep: Math.max(0, state.currentStep - 1),
        })),
}));
