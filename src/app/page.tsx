import { MultiStepForm } from "@/components/organisms/MultiStepForm";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24 selection:bg-primary selection:text-white">
            <MultiStepForm />

            <footer className="fixed bottom-0 left-0 w-full bg-primary text-white p-6 border-t-4 border-black z-50">
                <div className="flex justify-between items-center max-w-7xl mx-auto">
                    <span className="font-black text-xl uppercase tracking-tighter">The Workshop</span>
                    <span className="font-mono text-sm font-bold bg-black text-white px-2 py-1">VIBE SYSTEM v1.0</span>
                </div>
            </footer>
        </main>
    );
}
