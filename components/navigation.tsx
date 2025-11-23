"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#conteudo", label: "Conteúdo" },
    { href: "#turmas", label: "Turmas" },
    { href: "#investimento", label: "Investimento" },
    { href: "#contato", label: "Contato" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="#inicio" className="flex items-center gap-2 group">
            <span className={`font-serif font-semibold text-xl ${isScrolled ? "text-[#3d2f24]" : "text-white"}`}>
              Ellen Kwiatkowski
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors relative group ${
                  isScrolled ? "text-[#5a4a3a]/70 hover:text-[#8b7355]" : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300 ${
                    isScrolled ? "bg-[#8b7355]" : "bg-white"
                  }`}
                />
              </Link>
            ))}
            <Button
              asChild
              className={`rounded-full ${
                isScrolled ? "bg-[#8b7355] hover:bg-[#6b5647] text-white" : "bg-white text-[#5a4a3a] hover:bg-white/90"
              }`}
            >
              <Link href="#contato">Entrar em Contato</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 ${isScrolled ? "text-[#3d2f24]" : "text-white"}`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#e5ddd5]">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#5a4a3a]/70 hover:text-[#8b7355] transition-colors py-2"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="bg-[#8b7355] hover:bg-[#6b5647] text-white mt-2 rounded-full">
              <Link href="#contato" onClick={() => setIsMobileMenuOpen(false)}>
                Entrar em Contato
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
