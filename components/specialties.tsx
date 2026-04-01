import Image from "next/image"

const specialties = [
    {
        image: "/assets/image11.jpg",
        title: "Torte Moderne",
        description: "Creazioni eleganti con glasse a specchio e design contemporaneo"
    },
    {
        image: "/assets/image12.jpg",
        title: "Bigne e Choux",
        description: "Delicati bigne decorati con fiori edibili e creme pregiate"
    },
    {
        image: "/assets/image6.jpg",
        title: "Torte alla Frutta",
        description: "Fresche torte con frutta di stagione e creme leggere"
    },
    {
        image: "/assets/image9.jpg",
        title: "Mousse al Cioccolato",
        description: "Irresistibili mousse con cioccolato fondente e nocciole"
    },
    {
        image: "/assets/image10.jpg",
        title: "Pasticceria Mignon",
        description: "Piccoli capolavori perfetti per ogni occasione"
    },
    {
        image: "/assets/image8.jpg",
        title: "Panettone Artigianale",
        description: "Il nostro panettone con lievito madre e ingredienti selezionati"
    }
]

export function Specialties() {
    return (
        <section id="specialita" className="py-16 sm:py-20 md:py-32 bg-background">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
                    <p className="text-primary text-xs sm:text-sm tracking-[0.2em] uppercase mb-3 sm:mb-4">Le Nostre Creazioni</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 sm:mb-6 text-foreground">
                        Specialità della Casa
                    </h2>
                    <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mb-4 sm:mb-6" />
                    <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed px-2">
                        Ogni dolce è un&apos;opera d&apos;arte creata con passione, ingredienti di prima qualità
                        e l&apos;esperienza di maestri pasticceri.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-8">
                    {specialties.map((specialty, index) => (
                        <div
                            key={index}
                            className="group relative bg-card rounded-xl sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 ring-1 ring-black/5"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={specialty.image}
                                    alt={specialty.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6 text-white drop-shadow-md">
                                <h3 className="text-sm sm:text-lg md:text-2xl font-serif font-medium mb-0.5 sm:mb-2 leading-tight">{specialty.title}</h3>
                                <p className="text-white/90 text-[11px] sm:text-xs md:text-sm font-light leading-relaxed hidden sm:block">{specialty.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
