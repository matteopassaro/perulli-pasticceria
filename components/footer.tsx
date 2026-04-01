import Image from "next/image"
import Link from "next/link"

export function Footer() {
    return (
        <footer className="bg-accent text-accent-foreground py-10 sm:py-16">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex flex-col items-center text-center">
                    {/* Logo */}
                    <div className="mb-5 sm:mb-8">
                        <Image
                            src="/logo.jpg"
                            alt="Perulli Eugenio Logo"
                            width={70}
                            height={70}
                            className="rounded-full w-[60px] h-[60px] sm:w-[80px] sm:h-[80px]"
                        />
                    </div>

                    {/* Brand Name */}
                    <div className="mb-6 sm:mb-8">
                        <p className="text-[10px] tracking-[0.4em] uppercase font-bold opacity-70 mb-1 sm:mb-2">Pasticceria</p>
                        <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight">Perulli Eugenio</h3>
                        <p className="text-sm sm:text-base italic opacity-90 mt-1 sm:mt-2 font-serif">Scelta di Gusto</p>
                    </div>

                    {/* Navigation */}
                    <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3 sm:gap-8 mb-8 sm:mb-10 px-2">
                        <Link href="#home" className="text-xs sm:text-sm font-bold tracking-widest uppercase hover:text-white transition-colors opacity-80 hover:opacity-100 touch-manipulation">
                            Home
                        </Link>
                        <Link href="#chi-siamo" className="text-xs sm:text-sm font-bold tracking-widest uppercase hover:text-white transition-colors opacity-80 hover:opacity-100 touch-manipulation">
                            Chi Siamo
                        </Link>
                        <Link href="#specialita" className="text-xs sm:text-sm font-bold tracking-widest uppercase hover:text-white transition-colors opacity-80 hover:opacity-100 touch-manipulation">
                            Specialità
                        </Link>
                        <Link href="#menu" className="text-xs sm:text-sm font-bold tracking-widest uppercase hover:text-white transition-colors opacity-80 hover:opacity-100 touch-manipulation">
                            Menu
                        </Link>
                        <Link href="#galleria" className="text-xs sm:text-sm font-bold tracking-widest uppercase hover:text-white transition-colors opacity-80 hover:opacity-100 touch-manipulation">
                            Galleria
                        </Link>
                        <Link href="#contatti" className="text-xs sm:text-sm font-bold tracking-widest uppercase hover:text-white transition-colors opacity-80 hover:opacity-100 touch-manipulation">
                            Contatti
                        </Link>
                    </nav>

                    {/* Divider */}
                    <div className="w-24 sm:w-32 h-px bg-accent-foreground/20 mb-6 sm:mb-8" />

                    {/* Copyright */}
                    <p className="text-xs sm:text-sm opacity-60">
                        &copy; {new Date().getFullYear()} Pasticceria Perulli Eugenio. Tutti i diritti riservati.
                    </p>
                    <p className="text-[10px] sm:text-xs opacity-40 mt-1 sm:mt-2">
                        Bari, Puglia - Italia
                    </p>
                </div>
            </div>
        </footer>
    )
}
