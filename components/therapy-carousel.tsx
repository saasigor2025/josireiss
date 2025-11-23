"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const therapyImages = [
  {
    src: "/images/imagem-13333.jpeg",
    alt: "Sessão em grupo de ativação Kundalini com iluminação ambiente",
  },
  {
    src: "/images/whatsapp-image-2025-11-21-at-15-35-15-2.jpeg",
    alt: "Ellen aplicando técnica de terapia Kundalini em cliente",
  },
  {
    src: "/images/imagem-12222.jpeg",
    alt: "Terapia Kundalini ao ar livre no jardim com Ellen",
  },
  {
    src: "/images/imagem-1111.jpeg",
    alt: "Sessão de terapia Kundalini em grupo no jardim",
  },
  {
    src: "/images/imagem-14444.jpg",
    alt: "Detalhe das mãos durante aplicação de técnica Kundalini",
  },
]

export function TherapyCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? therapyImages.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === therapyImages.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        <div className="flex items-center justify-center gap-4 py-8">
          {/* Previous Image Peek */}
          <div className="hidden md:block relative w-32 h-80 rounded-2xl overflow-hidden opacity-40 transition-opacity hover:opacity-60">
            <Image
              src={
                therapyImages[(currentIndex - 1 + therapyImages.length) % therapyImages.length].src ||
                "/placeholder.svg" ||
                "/placeholder.svg"
              }
              alt={therapyImages[(currentIndex - 1 + therapyImages.length) % therapyImages.length].alt}
              fill
              className="object-cover"
            />
          </div>

          {/* Main Image */}
          <div className="relative w-full md:w-[500px] h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={therapyImages[currentIndex].src || "/placeholder.svg"}
              alt={therapyImages[currentIndex].alt}
              fill
              className="object-cover transition-all duration-500"
              priority
            />
          </div>

          {/* Next Image Peek */}
          <div className="hidden md:block relative w-32 h-80 rounded-2xl overflow-hidden opacity-40 transition-opacity hover:opacity-60">
            <Image
              src={therapyImages[(currentIndex + 1) % therapyImages.length].src || "/placeholder.svg"}
              alt={therapyImages[(currentIndex + 1) % therapyImages.length].alt}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Navigation Buttons */}
        <Button
          variant="outline"
          size="icon"
          onClick={goToPrevious}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background border-border/50 shadow-lg"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={goToNext}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background border-border/50 shadow-lg"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {therapyImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-accent w-8" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            aria-label={`Ir para imagem ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
