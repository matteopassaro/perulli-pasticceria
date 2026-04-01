"use client"

import { useState } from "react"
import { Coffee, IceCream, Wine, CakeSlice, Heart } from "lucide-react"

type MenuItem = { name: string; price: string }
type MenuSubcategory = { title: string; items: MenuItem[] }
type MenuCategory = {
    id: string
    title: string
    icon: React.ReactNode
    items?: MenuItem[]
    subcategories?: MenuSubcategory[]
}

const menuData: MenuCategory[] = [
    {
        id: "caffetteria",
        title: "Caffetteria",
        icon: <Coffee className="w-5 h-5" />,
        items: [
            { name: "Caffè espresso", price: "1,10" },
            { name: "Caffè corretto", price: "2,00" },
            { name: "Caffè dek", price: "1,30" },
            { name: "Caffè orzo / ginseng", price: "1,60 - 3,00" },
            { name: "Caffè Leccese", price: "2,00" },
            { name: "Espressino", price: "1,40" },
            { name: "Espressino dek", price: "1,70" },
            { name: "Espressino (soia/HD)", price: "2,00" },
            { name: "Cappuccino", price: "2,00" },
            { name: "Cappuccino (soia/HD)", price: "2,20 - 2,50" },
            { name: "Latte macchiato", price: "2,00" },
            { name: "Tè / Tisana", price: "3,00" },
            { name: "Cioccolata calda classica", price: "5,00" },
            { name: "Cioccolata calda aromatizzata", price: "5,00" }
        ]
    },
    {
        id: "shakerati",
        title: "Freddi",
        icon: <IceCream className="w-5 h-5" />,
        subcategories: [
            {
                title: "Caffè Shakerati",
                items: [
                    { name: "Caffè shakerato classico", price: "1,80" },
                    { name: "Caffè shakerato panna / Amaretto", price: "2,50" },
                    { name: "Caffè shakerato Bailyes / Rum", price: "3,00" },
                    { name: "Caffè shakerato Grand Marnier", price: "3,00" }
                ]
            },
            {
                title: "Milkshake & Frullati",
                items: [
                    { name: "Milkshake (Fragola, Pistacchio, Nutella)", price: "3,50" },
                    { name: "Frullati (Max due frutti)", price: "3,50" }
                ]
            }
        ]
    },
    {
        id: "bevande",
        title: "Bevande",
        icon: <Wine className="w-5 h-5" />,
        subcategories: [
            {
                title: "Aperitivi & Cocktail",
                items: [
                    { name: "Calice di vino / prosecco", price: "3,00" },
                    { name: "Aperol Spritz", price: "4,50" },
                    { name: "Campari Spritz / Negroni / Mojito", price: "5,00" },
                    { name: "Americano / Garibaldi", price: "5,00" },
                    { name: "Perullotto (Specialità)", price: "6,00" }
                ]
            },
            {
                title: "Birre & Analcolici",
                items: [
                    { name: "Acqua minerale 0,5 l", price: "1,00" },
                    { name: "Beck's / Heineken / Corona", price: "2,50" },
                    { name: "Ceres", price: "3,50" },
                    { name: "Bibite (Coca Cola, Fanta, Sprite)", price: "3,00" },
                    { name: "Cocktail Sanpellegrino / Sanbitter", price: "3,00" },
                    { name: "Mandorla / Menta / Orzata", price: "2,50 - 3,00" },
                    { name: "Spremuta di arancia / Tè freddo", price: "3,00" }
                ]
            },
            {
                title: "Liquori & Distillati",
                items: [
                    { name: "Amaro / Bayles / Vodka / Gin", price: "3,50" },
                    { name: "Grand Marnier / Cointreau", price: "3,50 - 4,00" },
                    { name: "Whisky / Rhum / Cognac", price: "5,00" }
                ]
            }
        ]
    },
    {
        id: "pasticceria",
        title: "Pasticceria",
        icon: <CakeSlice className="w-5 h-5" />,
        subcategories: [
            {
                title: "Dolci & Mignon",
                items: [
                    { name: "Mignon classica / Mandorlato", price: "1,20/pz" },
                    { name: "Mignon in bicchiere", price: "1,50/pz" },
                    { name: "Paste di mandorla / Pasticceria secca", price: "1,00/pz" },
                    { name: "Monoporzione", price: "5,00" },
                    { name: "Fetta di torta", price: "3,00 - 4,00" },
                    { name: "Torte su ordinazione / Piccola pasticc.", price: "30,00/kg" },
                    { name: "Torte in pasta di zucchero", price: "35,00/kg" }
                ]
            },
            {
                title: "Colazione",
                items: [
                    { name: "Cornetti vari", price: "1,50 - 1,70" },
                    { name: "Rocher al pistacchio / Tart berries", price: "2,00" },
                    { name: "Pain au chocolat leopardato", price: "2,00" },
                    { name: "Maritozzo alla panna", price: "3,00" },
                    { name: "Krapfen / Ciambella fritta", price: "1,50" }
                ]
            },
            {
                title: "Salato",
                items: [
                    { name: "Aperitivo (6 pz)", price: "6,00" },
                    { name: "Stuzzichini (Olive, Arachidi, Patatine)", price: "1,00" },
                    { name: "Panino / Trancio pizza / Treccia", price: "4,00" },
                    { name: "Coperto", price: "0,50" }
                ]
            }
        ]
    },
    {
        id: "speciali",
        title: "Speciali",
        icon: <Heart className="w-5 h-5" />,
        subcategories: [
            {
                title: "Vegan & Senza Zucchero",
                items: [
                    { name: "Cornetto / Brioche Vegan", price: "1,70" },
                    { name: "Torte Vegan su ordinazione", price: "30,00/kg" },
                    { name: "Torte Senza Zucchero su ordinazione", price: "35,00/kg" }
                ]
            },
            {
                title: "Senza Glutine & Lattosio",
                items: [
                    { name: "Cornetti / Krapfen / Pain au chocolat", price: "2,20" },
                    { name: "Muffin", price: "3,00" },
                    { name: "Monoporzione semifreddo", price: "5,00" },
                    { name: "Torte su ordinazione", price: "30,00/kg" }
                ]
            }
        ]
    }
]

function MenuItemRow({ item }: { item: MenuItem }) {
    return (
        <div className="flex justify-between items-baseline gap-3 py-3 sm:py-4 border-b border-white/15 last:border-0 hover:bg-white/5 transition-colors px-3 sm:px-4 rounded-xl group cursor-default">
            <span className="text-[15px] sm:text-lg md:text-xl font-medium tracking-tight text-white/95 group-hover:pl-1 transition-all duration-300 leading-snug">
                {item.name}
            </span>
            <span className="text-lg sm:text-xl md:text-2xl whitespace-nowrap font-bold text-white drop-shadow-lg shrink-0">
                {item.price} &euro;
            </span>
        </div>
    )
}

export function MenuSection() {
    const [activeTab, setActiveTab] = useState("caffetteria")

    const activeCategory = menuData.find((c) => c.id === activeTab)

    return (
        <section id="menu" className="py-16 sm:py-20 md:py-32 bg-primary text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-black/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/3 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 md:mb-20">
                    <p className="text-white/80 text-[10px] tracking-[0.4em] uppercase mb-3 sm:mb-4 font-bold drop-shadow-sm">
                        L&apos;Eccellenza Artigianale
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-5 sm:mb-8 drop-shadow-md">
                        Il Nostro Menu
                    </h2>
                    <div className="w-20 sm:w-24 h-1.5 bg-white/50 mx-auto mb-5 sm:mb-8 rounded-full shadow-inner" />
                    <p className="text-white/90 text-base sm:text-lg md:text-xl leading-relaxed font-light px-2 sm:px-4">
                        Dalla colazione all&apos;aperitivo, scopri l&apos;intera offerta della Pasticceria Perulli Eugenio,
                        realizzata ogni giorno con ingredienti freschissimi.
                    </p>
                </div>

                {/* Custom Tab Buttons - native buttons for bulletproof mobile touch */}
                <div className="max-w-6xl mx-auto">
                    <div
                        className="flex gap-2 sm:gap-3 mb-8 sm:mb-12 md:mb-16 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory sm:flex-wrap sm:justify-center sm:overflow-visible"
                        style={{ WebkitOverflowScrolling: "touch" }}
                    >
                        {menuData.map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setActiveTab(category.id)}
                                className={`
                                    flex flex-col items-center gap-1.5 px-4 sm:px-6 py-3 sm:py-4 rounded-2xl border font-medium
                                    min-w-[90px] sm:min-w-[110px] md:min-w-[120px] snap-center shrink-0 sm:shrink
                                    transition-all duration-200 touch-manipulation select-none cursor-pointer
                                    ${activeTab === category.id
                                        ? "bg-white text-primary border-white shadow-xl scale-105"
                                        : "border-white/20 bg-black/10 text-white/80 hover:bg-white/10 active:bg-white/20 shadow-lg"
                                    }
                                `}
                                style={{ WebkitTapHighlightColor: "transparent" }}
                            >
                                {category.icon}
                                <span className="text-xs sm:text-sm tracking-wide whitespace-nowrap">{category.title}</span>
                            </button>
                        ))}
                    </div>

                    {/* Active Tab Content */}
                    {activeCategory && (
                        <div key={activeCategory.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {activeCategory.subcategories ? (
                                <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                                    {activeCategory.subcategories.map((sub, idx) => (
                                        <div key={idx} className="bg-black/20 backdrop-blur-md rounded-2xl sm:rounded-[2.5rem] p-5 sm:p-6 md:p-8 shadow-2xl ring-1 ring-white/10 flex flex-col">
                                            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold mb-4 sm:mb-6 md:mb-8 border-b border-white/20 pb-3 sm:pb-4 text-white drop-shadow-sm">
                                                {sub.title}
                                            </h3>
                                            <div className="space-y-0.5 flex-grow">
                                                {sub.items.map((item, index) => (
                                                    <MenuItemRow key={index} item={item} />
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-black/20 backdrop-blur-md rounded-2xl sm:rounded-[2.5rem] p-5 sm:p-6 md:p-14 shadow-2xl ring-1 ring-white/10 max-w-4xl mx-auto">
                                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-center mb-6 sm:mb-8 md:mb-10 border-b border-white/20 pb-4 sm:pb-6 text-white drop-shadow-sm">
                                        {activeCategory.title}
                                    </h3>
                                    <div className="grid md:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-0.5">
                                        {activeCategory.items?.map((item, index) => (
                                            <MenuItemRow key={index} item={item} />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
