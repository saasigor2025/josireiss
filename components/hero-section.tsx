"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{
        background: "linear-gradient(135deg, #8A5B3D 0%, #6B5647 50%, #4A2F1D 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-white/8 blur-3xl animate-float-slow" />
        <div className="absolute bottom-32 left-10 w-40 h-40 rounded-full bg-white/6 blur-3xl animate-float" />

        {/* Decorative geometric shapes */}
        <div className="absolute top-1/3 left-1/4 w-2 h-2 rounded-full bg-white/20" />
        <div className="absolute top-1/4 left-1/3 w-1 h-1 rounded-full bg-white/15" />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-white/12" />
        <div className="absolute top-2/3 right-1/3 w-1.5 h-1.5 rounded-full bg-white/10" />

        {/* Subtle lines/accents */}
        <div className="absolute top-40 left-1/2 w-64 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="absolute bottom-40 right-1/4 w-48 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column - Text Content */}
          <div className="space-y-8 text-center lg:text-left text-white animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 backdrop-blur-md text-white text-sm font-medium tracking-wider border border-white/20">
              FORMAÇÃO DE FACILITADORES
            </div>

            <h1 className="font-serif font-bold text-6xl md:text-7xl lg:text-8xl leading-tight text-balance">
              KUNDALINI
            </h1>

            <p className="text-xl md:text-2xl text-white/95 leading-relaxed text-balance max-w-xl font-medium">
              Um mergulho profundo no despertar da tua energia vital e no poder criador que habita em ti.
            </p>

            <div className="lg:hidden relative">
              <div className="relative w-full max-w-md mx-auto">
                <Image
                  src="/images/therapy-session.jpeg"
                  alt="Sessão de terapia Kundalini"
                  width={500}
                  height={600}
                  className="w-full h-auto rounded-[1.25rem] shadow-2xl"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 pt-6">
              <Button
                asChild
                size="lg"
                className="bg-[#C9A27D] text-[#4A2F1D] hover:bg-[#D9B27A] text-lg px-8 py-6 rounded-full font-semibold shadow-lg btn-hover-scale"
              >
                <Link href="#turmas">Ver Próximas Turmas</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="text-lg px-8 py-6 rounded-full bg-transparent text-white border-2 border-white/40 hover:bg-white/15 hover:border-white/60 btn-hover-scale"
              >
                <Link href="#sobre">Saiba Mais</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12">
              <div className="text-center space-y-2">
                <div className="font-serif text-5xl font-bold text-[#D9B27A]">12h</div>
                <div className="text-sm text-white/70 uppercase tracking-wide font-medium">Formação Intensiva</div>
              </div>
              <div className="text-center space-y-2">
                <div className="font-serif text-5xl font-bold text-[#D9B27A]">6 meses</div>
                <div className="text-sm text-white/70 uppercase tracking-wide font-medium">Acompanhamento</div>
              </div>
              <div className="text-center space-y-2">
                <div className="font-serif text-5xl font-bold text-[#D9B27A]">100%</div>
                <div className="text-sm text-white/70 uppercase tracking-wide font-medium">Vivencial</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="absolute -right-10 top-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
            <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
              <Image
                src="/images/therapy-session.jpeg"
                alt="Sessão de terapia Kundalini"
                width={500}
                height={600}
                className="w-full h-auto rounded-[1.25rem] shadow-2xl"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
