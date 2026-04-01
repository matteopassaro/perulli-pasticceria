"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"

const galleryImages = [
    {
        src: "/assets/image7.jpg",
        alt: "Torta Moderna",
        span: "md:col-span-2 md:row-span-2"
    },
    {
        src: "/assets/image13.jpg",
        alt: "Torta Frutta",
        span: ""
    },
    {
        src: "/assets/image12.jpg",
        alt: "Bigne",
        span: ""
    },
    {
        src: "/assets/image11.jpg",
        alt: "Mousse",
        span: "md:col-span-2"
    },
    {
        src: "/assets/image10.jpg",
        alt: "Mignon",
        span: ""
    },
    {
        src: "/assets/image9.jpg",
        alt: "Pasticceria",
        span: ""
    },
    {
        src: "/assets/image6.jpg",
        alt: "Salato",
        span: "md:row-span-2"
    },
    {
        src: "/assets/image5.jpg",
        alt: "Cioccolato",
        span: ""
    },
    {
        src: "/assets/image8.jpg",
        alt: "Panettone",
        span: ""
    }
]

export function Gallery() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null)
    const [selectedAlt, setSelectedAlt] = useState<string>("")

    return (
        <section id="galleria" className="py-16 sm:py-20 md:py-32 bg-secondary">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
                    <p className="text-primary text-xs sm:text-sm tracking-[0.2em] uppercase mb-3 sm:mb-4">Le Nostre Creazioni</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 sm:mb-6 text-foreground">
                        Galleria
                    </h2>
                    <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mb-4 sm:mb-6" />
                    <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed px-2">
                        Un assaggio visivo delle nostre creazioni. Ogni foto racconta la cura e la passione che mettiamo nel nostro lavoro.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[250px]">
                    {galleryImages.map((image, index) => (
                        <button
                            key={index}
                            type="button"
                            className={`relative rounded-lg sm:rounded-xl overflow-hidden cursor-pointer group touch-manipulation ${image.span}`}
                            onClick={() => {
                                setSelectedImage(image.src)
                                setSelectedAlt(image.alt)
                            }}
                            style={{ WebkitTapHighlightColor: "transparent" }}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover group-hover:scale-105 group-active:scale-[1.02] transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 group-active:bg-black/30 transition-all duration-300 flex items-center justify-center">
                                <span className="text-white text-sm sm:text-lg font-serif font-medium tracking-wide drop-shadow-md transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    Visualizza
                                </span>
                            </div>
                        </button>
                    ))}
                </div>

                <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
                    <DialogContent className="max-w-[95vw] sm:max-w-4xl p-1 sm:p-0 bg-transparent border-0">
                        <DialogTitle className="sr-only">{selectedAlt}</DialogTitle>
                        {selectedImage && (
                            <div className="relative aspect-[4/3] w-full">
                                <Image
                                    src={selectedImage}
                                    alt={selectedAlt}
                                    fill
                                    className="object-contain rounded-lg"
                                />
                            </div>
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </section>
    )
}
