import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Specialties } from "@/components/specialties"
import { MenuSection } from "@/components/menu-section"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Bakery",
        "name": "Pasticceria Perulli Eugenio",
        "image": "https://www.pasticceriaperulli.it/logo.jpg",
        "url": "https://www.pasticceriaperulli.it",
        "telephone": "+390801234567",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Bari",
            "addressLocality": "Bari",
            "postalCode": "70100",
            "addressCountry": "IT"
        },
        "priceRange": "€€",
        "servesCuisine": "Italian Bakery, Caffetteria, Dolci Vegani, Torte"
    };

    return (
        <main className="min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <Hero />
            <About />
            <Specialties />
            <MenuSection />
            <Gallery />
            <Contact />
            <Footer />
        </main>
    )
}
