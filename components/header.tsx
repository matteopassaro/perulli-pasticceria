"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, Phone, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#chi-siamo", label: "Chi Siamo" },
    { href: "#specialita", label: "Specialità" },
    { href: "#menu", label: "Menu" },
    { href: "#galleria", label: "Galleria" },
    { href: "#contatti", label: "Contatti" },
]

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [mounted, setMounted] = useState(false)

    // Need to track mount state for portal
    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = ""
        }
        return () => {
            document.body.style.overflow = ""
        }
    }, [isOpen])

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false)
            }
        }
        window.addEventListener("keydown", handleEscape)
        return () => window.removeEventListener("keydown", handleEscape)
    }, [])

    const handleNavClick = () => {
        setIsOpen(false)
    }

    const openMenu = () => setIsOpen(true)
    const closeMenu = () => setIsOpen(false)

    // Mobile menu rendered via portal to avoid being constrained by 
    // the header's fixed/backdrop-blur/transform stacking context,
    // which breaks position:fixed on iOS Safari
    const mobileMenu = isOpen && mounted ? createPortal(
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm lg:hidden"
                onClick={closeMenu}
                style={{ WebkitTapHighlightColor: "transparent" }}
            />

            {/* Slide-in Panel */}
            <div
                className="fixed top-0 right-0 bottom-0 z-[9999] w-[85vw] max-w-[360px] bg-background shadow-2xl lg:hidden flex flex-col overflow-y-auto overscroll-contain"
                style={{ WebkitOverflowScrolling: "touch" }}
                id="mobile-nav"
                role="dialog"
                aria-modal="true"
                aria-label="Menu principale"
            >
                {/* Close button */}
                <div className="flex items-center justify-between p-5 pb-1">
                    <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10">
                            <Image
                                src="/logo.jpg"
                                alt="Perulli Eugenio Logo"
                                fill
                                className="object-contain rounded-full"
                            />
                        </div>
                        <div>
                            <p className="text-xs tracking-[0.16em] uppercase text-muted-foreground font-medium">Pasticceria</p>
                            <p className="text-base font-serif font-bold">Perulli Eugenio</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={closeMenu}
                        className="p-2 rounded-full bg-muted/50 text-foreground hover:bg-muted transition-colors touch-manipulation"
                        style={{ WebkitTapHighlightColor: "transparent" }}
                        aria-label="Chiudi menu"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Divider */}
                <div className="mx-5 mt-4 mb-2 h-px bg-border" />

                {/* Navigation Links */}
                <nav className="flex flex-col px-3 py-2 flex-1 gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={handleNavClick}
                            className="flex items-center justify-between px-4 py-3.5 rounded-2xl text-[17px] font-medium tracking-wide text-foreground hover:bg-primary/10 active:bg-primary/15 transition-colors touch-manipulation"
                            style={{ WebkitTapHighlightColor: "transparent" }}
                        >
                            <span>{link.label}</span>
                            <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </Link>
                    ))}
                </nav>

                {/* CTA Button at bottom */}
                <div className="p-5 pt-3 mt-auto">
                    <a
                        href="tel:+390801234567"
                        onClick={handleNavClick}
                        className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/25 active:scale-[0.97] transition-all touch-manipulation"
                        style={{ WebkitTapHighlightColor: "transparent" }}
                    >
                        <Phone className="w-5 h-5" />
                        Chiama Ora
                    </a>
                    <p className="text-center text-xs text-muted-foreground mt-3 opacity-70">
                        Pasticceria Perulli Eugenio — Bari
                    </p>
                </div>
            </div>
        </>,
        document.body
    ) : null

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-300 ${isScrolled
                        ? "bg-background/95 backdrop-blur-md shadow-md py-2"
                        : "bg-transparent py-4"
                    }`}
            >
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <Link href="#home" className="flex items-center gap-3">
                        <div className="relative w-11 h-11 md:w-14 md:h-14">
                            <Image
                                src="/logo.jpg"
                                alt="Perulli Eugenio Logo"
                                fill
                                className="object-contain rounded-full"
                            />
                        </div>
                        <div className={`hidden sm:block transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}>
                            <p className="text-[10px] tracking-[0.3em] uppercase font-medium opacity-80">Pasticceria</p>
                            <p className="text-xl font-serif font-bold tracking-tight">Perulli Eugenio</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-xs tracking-widest uppercase transition-all hover:text-primary font-bold ${isScrolled ? "text-foreground" : "text-white drop-shadow-sm"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Button
                            asChild
                            className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 shadow-lg shadow-primary/20 font-bold transition-all active:scale-95"
                        >
                            <a href="tel:+390801234567">
                                <Phone className="w-4 h-4 mr-2" />
                                Chiama
                            </a>
                        </Button>
                    </nav>

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation()
                            openMenu()
                        }}
                        className={cn(
                            "lg:hidden relative z-[100] p-3 rounded-xl transition-all active:scale-90",
                            "touch-manipulation select-none",
                            isScrolled ? "text-foreground" : "text-white drop-shadow-md"
                        )}
                        style={{ WebkitTapHighlightColor: "transparent" }}
                        aria-label="Apri menu"
                        aria-expanded={isOpen}
                        aria-controls="mobile-nav"
                    >
                        <Menu className="w-7 h-7" strokeWidth={2.5} />
                    </button>
                </div>
            </header>

            {/* Mobile menu rendered via portal to document.body */}
            {mobileMenu}
        </>
    )
}
