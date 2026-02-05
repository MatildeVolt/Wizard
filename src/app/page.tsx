import { MultiStepForm } from "@/components/organisms/MultiStepForm";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24 selection:bg-primary selection:text-white">
            <MultiStepForm />

            <footer className="fixed bottom-4 left-4 text-xs font-mono opacity-50">
                VIBE CODING SYSTEM v1.0
            </footer>
        </main>
    );
}
