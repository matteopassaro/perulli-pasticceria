"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
    return (
        <section id="home" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/assets/image_cover.jpg"
                    alt="Pasticceria Perulli Eugenio"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 backdrop-blur-[2px]" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-5 sm:px-6 max-w-4xl mx-auto pt-16 sm:pt-0">
                <div className="mb-6 sm:mb-8">
                    <Image
                        src="/logo.jpg"
                        alt="Perulli Eugenio Logo"
                        width={100}
                        height={100}
                        className="mx-auto rounded-full shadow-2xl w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px]"
                    />
                </div>

                <p className="text-white/90 text-xs sm:text-sm md:text-base tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4 drop-shadow-md">
                    Pasticceria Artigianale
                </p>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 tracking-wide drop-shadow-xl font-serif leading-[1.1]">
                    Perulli Eugenio
                </h1>

                <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-light italic mb-3 sm:mb-4 drop-shadow-lg font-serif">
                    Scelta di Gusto
                </p>

                <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light drop-shadow-md px-2">
                    Dal cuore di Bari, dove la tradizione pugliese incontra la passione artigianale.
                    Ogni dolce racconta una storia di amore e dedizione.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center mt-6 sm:mt-8 px-4 sm:px-0">
                    <Button
                        asChild
                        size="lg"
                        className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 sm:py-4 text-base sm:text-lg shadow-xl shadow-primary/30 transition-all font-medium active:scale-95 touch-manipulation"
                    >
                        <a href="#menu">Scopri il Menu</a>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="bg-white/10 border-white/40 text-white hover:bg-white/20 hover:text-white rounded-full px-8 py-6 sm:py-4 text-base sm:text-lg backdrop-blur-md shadow-lg transition-all font-medium active:scale-95 touch-manipulation"
                    >
                        <a href="#contatti">Vieni a Trovarci</a>
                    </Button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <a
                href="#chi-siamo"
                className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/70 hover:text-primary-foreground transition-colors animate-bounce touch-manipulation"
            >
                <ChevronDown className="w-7 h-7 sm:w-8 sm:h-8" />
                <span className="sr-only">Scorri verso il basso</span>
            </a>
        </section>
    )
}
