"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  const menuItems = [
    { label: "Início", id: "hero" },
    { label: "Desafios", id: "pain" },
    { label: "Soluções", id: "solutions" },
    { label: "Benefícios", id: "benefits" },
    { label: "Sobre", id: "about" },
    { label: "Contato", id: "cta" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-neutral-200 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-auto h-16 relative flex items-center">
              <img
                src="/images/generated-20image-20november-2023-2c-202025-20-205-50pm-20-282-29.png"
                alt="Josi Reis Consultoria"
                className="h-full w-auto"
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <button className="hidden lg:block px-6 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary/90 transition-all">
            Agendar Consulta
          </button>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 hover:bg-neutral-100 rounded-lg">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="lg:hidden pb-6 space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-2 py-2 text-sm font-medium text-foreground hover:bg-neutral-100 rounded-lg transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button className="w-full px-6 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary/90 transition-all">
              Agendar Consulta
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
