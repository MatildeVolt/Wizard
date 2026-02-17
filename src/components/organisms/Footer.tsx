import Link from 'next/link';

export const Footer = () => {
    return (
        <footer className="w-full bg-electric text-white border-t-4 border-black font-bold py-8 px-4 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                {/* Generic Logo / Brand */}
                <div className="flex flex-col items-center md:items-start space-y-2">
                    <span className="text-2xl font-black tracking-tighter uppercase bg-black text-white px-2 py-1">
                        THE WORKSHOP
                    </span>
                    <span className="text-xs uppercase font-mono tracking-widest opacity-80">
                        VIBE COLLECTION © {new Date().getFullYear()}
                    </span>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-wrap justify-center gap-6 text-sm uppercase tracking-wide">
                    <Link href="/privacy-policy" className="hover:underline hover:text-black transition-colors duration-200">
                        Privacy Policy
                    </Link>
                    <Link href="/terms-of-service" className="hover:underline hover:text-black transition-colors duration-200">
                        Terms of Service
                    </Link>
                    <Link href="/contact" className="hover:underline hover:text-black transition-colors duration-200">
                        Contact
                    </Link>
                    <Link href="/credits" className="hover:underline hover:text-black transition-colors duration-200">
                        Credits
                    </Link>
                </nav>
            </div>
        </footer>
    );
};
