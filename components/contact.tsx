import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
    return (
        <section id="contatti" className="py-16 sm:py-20 md:py-32 bg-background">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
                    <p className="text-primary text-[10px] tracking-[0.3em] uppercase mb-3 sm:mb-4 font-bold">Vieni a Trovarci</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 sm:mb-6 text-foreground drop-shadow-sm">
                        Contatti
                    </h2>
                    <div className="w-16 sm:w-20 h-1.5 bg-primary mx-auto mb-5 sm:mb-8 rounded-full" />
                    <p className="text-foreground text-sm sm:text-base md:text-lg leading-relaxed font-medium px-2 sm:px-4">
                        Ti aspettiamo nella nostra pasticceria per farti assaporare le nostre creazioni artigianali.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
                    {/* Location */}
                    <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl shadow-black/5 text-center border border-border/50 hover:shadow-2xl transition-all duration-300 active:scale-[0.98]">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 ring-4 ring-primary/5">
                            <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-serif font-bold mb-3 sm:mb-4 text-foreground">Dove Siamo</h3>
                        <p className="text-foreground/90 leading-relaxed font-medium text-sm sm:text-base">
                            Via Example, 123<br />
                            70100 Bari (BA)<br />
                            Puglia, Italia
                        </p>
                        <Button
                            asChild
                            variant="outline"
                            className="mt-5 sm:mt-8 rounded-full border-primary/30 text-primary hover:bg-primary hover:text-white font-bold px-6 sm:px-8 shadow-sm transition-all active:scale-95 touch-manipulation w-full sm:w-auto"
                        >
                            <a
                                href="https://maps.google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Apri in Maps
                            </a>
                        </Button>
                    </div>

                    {/* Phone */}
                    <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl shadow-black/5 text-center border border-border/50 hover:shadow-2xl transition-all duration-300 active:scale-[0.98]">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 ring-4 ring-primary/5">
                            <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-serif font-bold mb-3 sm:mb-4 text-foreground">Chiamaci</h3>
                        <p className="text-foreground/90 leading-relaxed mb-3 sm:mb-4 font-medium text-sm sm:text-base">
                            Per ordini e informazioni
                        </p>
                        <a
                            href="tel:+390801234567"
                            className="text-xl sm:text-2xl font-bold text-primary hover:text-accent transition-all drop-shadow-sm touch-manipulation"
                        >
                            080 123 4567
                        </a>
                        <Button
                            asChild
                            className="mt-5 sm:mt-8 rounded-full bg-primary text-white hover:bg-primary/90 w-full font-bold shadow-lg shadow-primary/20 py-5 sm:py-6 text-base sm:text-lg transition-all active:scale-95 touch-manipulation"
                        >
                            <a href="tel:+390801234567">
                                Chiama Ora
                            </a>
                        </Button>
                    </div>

                    {/* Hours */}
                    <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl shadow-black/5 text-center border border-border/50 hover:shadow-2xl transition-all duration-300 sm:col-span-2 lg:col-span-1 active:scale-[0.98]">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 ring-4 ring-primary/5">
                            <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-serif font-bold mb-3 sm:mb-4 text-foreground">Orari di Apertura</h3>
                        <div className="text-foreground/90 space-y-2 sm:space-y-3 font-medium text-sm sm:text-base">
                            <p className="bg-black/5 py-2.5 sm:py-2 px-4 rounded-xl border border-black/5">
                                <span className="font-bold text-foreground">Lunedì - Sabato</span><br />
                                07:00 - 21:00
                            </p>
                            <p className="bg-black/5 py-2.5 sm:py-2 px-4 rounded-xl border border-black/5">
                                <span className="font-bold text-foreground">Domenica</span><br />
                                07:00 - 14:00
                            </p>
                        </div>
                    </div>
                </div>

                {/* Social Media */}
                <div className="text-center mt-12 sm:mt-16">
                    <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">Seguici sui social</p>
                    <div className="flex justify-center gap-4">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground active:scale-90 transition-all text-primary touch-manipulation"
                            style={{ WebkitTapHighlightColor: "transparent" }}
                        >
                            <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                            <span className="sr-only">Instagram</span>
                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground active:scale-90 transition-all text-primary touch-manipulation"
                            style={{ WebkitTapHighlightColor: "transparent" }}
                        >
                            <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
                            <span className="sr-only">Facebook</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
