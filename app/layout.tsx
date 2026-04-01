import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Lato } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-cormorant"
})

const lato = Lato({
    subsets: ["latin"],
    weight: ["300", "400", "700"],
    variable: "--font-lato"
})

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    viewportFit: 'cover',
    themeColor: '#7297AF',
}

export const metadata: Metadata = {
    metadataBase: new URL('https://www.pasticceriaperulli.it'),
    title: 'Pasticceria Perulli Eugenio | Torte e Dolci Artigianali a Bari',
    description: 'La migliore pasticceria artigianale a Bari. Cornetti caldi, pasticceria mignon, torte personalizzate, cioccolato e specialità vegane. Qualità e passione dal cuore della Puglia.',
    keywords: 'pasticceria Bari, torte su ordinazione Bari, cornetti Bari, pasticceria artigianale Bari, dolci vegani Bari, pasticceria mignon Bari, buffet salati Bari, Perulli Eugenio',
    generator: 'Next.js',
    icons: {
        icon: '/logo.jpg',
        apple: '/logo.jpg',
    },
    openGraph: {
        title: 'Pasticceria Perulli Eugenio | Torte e Dolci a Bari',
        description: 'Pasticceria artigianale a Bari. Scopri le nostre specialità dolci e salate, create ogni giorno con passione.',
        images: ['/logo.jpg'],
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="it">
            <body className={`${cormorant.variable} ${lato.variable} font-serif antialiased`}>
                {children}
            </body>
        </html>
    )
}
