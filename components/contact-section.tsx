"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram } from "lucide-react"

export function ContactSection() {
  return (
    <section
      id="contato"
      className="relative py-20 lg:py-32 bg-gradient-to-br from-[#5a4a3a] via-[#6b5647] to-[#7a6556]"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-amber-400/10 blob animate-float" />
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-orange-300/10 blob animate-float-slow" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="p-12 md:p-16 bg-white/95 backdrop-blur-sm rounded-[3rem] text-center space-y-8 shadow-2xl">
            <div className="space-y-6">
              <h2 className="font-serif font-bold text-4xl md:text-5xl text-[#3d2f24]">
                Pronta para Despertar a Tua Kundalini?
              </h2>
              <p className="text-lg text-[#5a4a3a]/80 leading-relaxed max-w-2xl mx-auto">
                Essa formação é um chamado da tua alma. Um convite para mergulhar profundamente no teu próprio
                despertar, liberar bloqueios, expandir a consciência e reconectar-te com o poder criador que habita em
                ti.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                className="bg-[#8b7355] hover:bg-[#6b5647] text-white min-w-[220px] rounded-full py-6 text-base font-medium shadow-lg"
                onClick={() =>
                  window.open(
                    "https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20a%20Formação%20em%20Ativação%20da%20Kundalini",
                    "_blank",
                  )
                }
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="min-w-[220px] rounded-full py-6 text-base font-medium bg-transparent border-2 border-[#8b7355] text-[#5a4a3a] hover:bg-[#8b7355]/10"
                onClick={() => window.open("https://instagram.com/ellenkwiatkowski", "_blank")}
              >
                <Instagram className="w-5 h-5 mr-2" />
                Instagram
              </Button>
            </div>

            <div className="pt-8 border-t border-[#e5ddd5]">
              <p className="text-[#5a4a3a]/70">
                Se tiveres alguma dúvida ou quiseres que eu te envie o link de pagamento para garantir a tua vaga, é só
                me chamar! ✨🪷
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
