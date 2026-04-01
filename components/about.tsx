import Image from "next/image"

export function About() {
    return (
        <section id="chi-siamo" className="py-16 sm:py-20 md:py-32 bg-secondary">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">
                    {/* Images Grid */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="space-y-3 sm:space-y-4">
                            <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl ring-1 ring-black/5">
                                <Image
                                    src="/assets/image3.jpg"
                                    alt="Chef Eugenio"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <div className="relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl ring-1 ring-black/5">
                                <Image
                                    src="/assets/image5.jpg"
                                    alt="Uova cioccolato"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                        </div>
                        <div className="space-y-3 sm:space-y-4 pt-6 sm:pt-8">
                            <div className="relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl ring-1 ring-black/5">
                                <Image
                                    src="/assets/image2.jpg"
                                    alt="Pasticcere"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl ring-1 ring-black/5">
                                <Image
                                    src="/assets/image1.jpg"
                                    alt="Creazione"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="lg:pl-8">
                        <p className="text-primary text-xs sm:text-sm tracking-[0.2em] uppercase mb-3 sm:mb-4">La Nostra Storia</p>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-5 sm:mb-6 text-foreground leading-tight">
                            Passione e Tradizione dal Cuore della Puglia
                        </h2>
                        <div className="w-16 sm:w-20 h-1 bg-primary mb-6 sm:mb-8" />

                        <div className="space-y-4 sm:space-y-6 text-muted-foreground leading-relaxed">
                            <p className="text-base sm:text-lg">
                                La Pasticceria Perulli Eugenio nasce dalla passione per l&apos;arte dolciaria
                                e dalla volontà di portare eccellenza artigianale nel cuore di Bari.
                            </p>
                            <p className="text-sm sm:text-base">
                                Ogni giorno, le nostre mani creano dolci che raccontano storie:
                                dalla selezione delle materie prime più pregiate, alla cura meticolosa
                                di ogni dettaglio. I nostri cornetti profumati al mattino, le torte
                                che celebrano i momenti speciali, le creazioni di cioccolato che
                                sono vere opere d&apos;arte.
                            </p>
                            <p className="text-sm sm:text-base">
                                Siamo orgogliosi di offrire anche opzioni per tutti: dolci vegani,
                                senza glutine e senza lattosio, perché il piacere della buona
                                pasticceria deve essere accessibile a tutti.
                            </p>
                        </div>

                        <div className="mt-8 sm:mt-10 flex flex-wrap gap-6 sm:gap-8">
                            <div className="text-center">
                                <p className="text-3xl sm:text-4xl font-light text-primary">100%</p>
                                <p className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wide">Artigianale</p>
                            </div>
                            <div className="text-center">
                                <p className="text-3xl sm:text-4xl font-light text-primary">Ogni</p>
                                <p className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wide">Giorno Fresco</p>
                            </div>
                            <div className="text-center">
                                <p className="text-3xl sm:text-4xl font-light text-primary">Con</p>
                                <p className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wide">Amore</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
