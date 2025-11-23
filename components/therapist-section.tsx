import { Heart } from "lucide-react"
import Image from "next/image"

export function TherapistSection() {
  return (
    <section id="terapeuta" className="relative py-20 lg:py-32 bg-[#f5f1ed]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-20 w-80 h-80 rounded-full bg-[#c9b8a8]/20 blob animate-float" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 md:order-1">
              <div className="absolute -left-10 top-1/4 w-64 h-64 rounded-full bg-[#d4c4b0]/30 blur-3xl animate-pulse-glow" />
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                <Image
                  src="/images/img-8045.jpg"
                  alt="Ellen Kwiatkowski - Terapeuta Integrativa"
                  width={500}
                  height={600}
                  className="w-full h-auto rounded-[2.5rem] shadow-2xl"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>

            <div className="space-y-6 order-1 md:order-2">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8b7355]/10 text-[#5a4a3a] text-sm font-medium uppercase tracking-wider">
                  Facilitadora
                </div>
                <h2 className="font-serif font-bold text-4xl md:text-5xl text-[#3d2f24]">Ellen Kwiatkowski</h2>
                <p className="text-xl font-medium text-[#6b5647]">Terapeuta Integrativa (Corpo - Mente - Espírito)</p>
              </div>

              <div className="space-y-4 text-[#5a4a3a]/80 leading-relaxed">
                <p>
                  Com <span className="font-semibold text-[#3d2f24]">4 anos de experiência</span> como Terapeuta
                  Integrativa, busco trabalhar o ser como um todo, unindo técnicas energéticas voltadas para o
                  autoconhecimento, expansão da consciência e despertar espiritual.
                </p>
                <p>
                  Sempre com o propósito de elevar a tua frequência, liberar bloqueios, resgatar o teu poder interior e
                  te reconectar com a tua essência e com a Fonte Divina.
                </p>
                <div className="p-6 bg-[#8b7355]/5 border-l-4 border-[#8b7355] rounded-r-2xl space-y-3">
                  <div className="flex items-center gap-2 text-[#6b5647]">
                    <Heart className="w-5 h-5" />
                    <span className="font-semibold text-[#3d2f24]">Minha Jornada</span>
                  </div>
                  <p className="text-sm">
                    Trabalhar com o Despertar da Kundalini transformou profundamente a minha vida — foi um verdadeiro
                    renascimento. Conhecer e vivenciar o despertar dessa energia sagrada me trouxe mais força, presença,
                    poder pessoal e clareza de propósito.
                  </p>
                </div>
                <p>
                  Por isso, escolhi compartilhar esse caminho e levar essa experiência de transformação e reconexão a
                  outras pessoas que também sentem o chamado de despertar a sua própria luz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
