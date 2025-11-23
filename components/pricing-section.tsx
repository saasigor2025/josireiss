import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, MapPin, Laptop, User, CreditCard } from "lucide-react"
import Link from "next/link"

export function PricingSection() {
  const pricingPlans = [
    {
      icon: MapPin,
      title: "Turmas Presenciais",
      subtitle: "Florianópolis, Santos ou Porto Alegre",
      originalPrice: "R$ 1.598,00",
      blackFridayPrice: "R$ 1.298,00",
      features: [
        "Formação completa de 12 horas",
        "Experiência imersiva presencial",
        "6 meses de acompanhamento",
        "Material didático completo",
        "Certificado de conclusão",
        "Suporte contínuo via WhatsApp",
      ],
      popular: true,
    },
    {
      icon: Laptop,
      title: "Online em Grupo",
      subtitle: "Via Zoom - 24 e 25 de Janeiro",
      originalPrice: "R$ 1.298,00",
      blackFridayPrice: "R$ 1.098,00",
      features: [
        "Formação completa de 12 horas",
        "2 dias intensivos via Zoom",
        "6 meses de acompanhamento",
        "Material didático digital",
        "Certificado de conclusão",
        "Suporte contínuo via WhatsApp",
      ],
    },
    {
      icon: User,
      title: "Online Individual",
      subtitle: "Aulas gravadas + encontro ao vivo",
      originalPrice: "R$ 1.298,00",
      blackFridayPrice: "R$ 698,00",
      features: [
        "Aulas teóricas gravadas",
        "Encontro ao vivo para práticas",
        "Flexibilidade de horários",
        "6 meses de acompanhamento",
        "Certificado de conclusão",
        "Disponível a partir de 1º/12",
      ],
      featured: true,
    },
  ]

  return (
    <section id="investimento" className="relative py-20 lg:py-32 bg-[#d4c4b0]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-[#8b7355]/10 blob animate-float" />
        <div className="absolute bottom-1/4 left-20 w-80 h-80 rounded-full bg-[#a89080]/10 blob animate-float-slow" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5a4a3a]/10 text-[#3d2f24] text-sm font-medium uppercase tracking-wider">
              Investimento
            </div>
            <h2 className="font-serif font-bold text-5xl md:text-6xl text-[#3d2f24]">Valores da Formação</h2>
            <Badge className="bg-[#6b5647] text-white text-base px-6 py-3 rounded-full hover:bg-[#5a4a3a]">
              🎉 Promoção Black Friday - Válida até 30/11
            </Badge>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`p-8 space-y-6 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 card-3d relative ${
                  plan.featured
                    ? "bg-gradient-to-br from-[#8b7355] to-[#6b5647] text-white border-2 border-[#8b7355]"
                    : plan.popular
                      ? "bg-white border-2 border-[#8b7355]"
                      : "bg-white border border-[#e5ddd5]"
                }`}
              >
                {plan.featured && (
                  <Badge className="absolute top-4 right-4 bg-amber-400 text-[#3d2f24] hover:bg-amber-300 border-none">
                    Melhor Custo
                  </Badge>
                )}
                {plan.popular && (
                  <Badge className="absolute top-4 right-4 bg-[#8b7355] text-white hover:bg-[#6b5647] border-none">
                    Mais Popular
                  </Badge>
                )}

                <div className="space-y-4">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center ${
                      plan.featured ? "bg-white/10 backdrop-blur-sm" : "bg-[#8b7355]/10"
                    }`}
                  >
                    <plan.icon className={`w-7 h-7 ${plan.featured ? "text-amber-300" : "text-[#6b5647]"}`} />
                  </div>
                  <div>
                    <h3 className={`font-serif font-bold text-2xl ${plan.featured ? "text-white" : "text-[#3d2f24]"}`}>
                      {plan.title}
                    </h3>
                    <p className={`text-sm mt-1 ${plan.featured ? "text-white/80" : "text-[#5a4a3a]/70"}`}>
                      {plan.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-sm line-through ${plan.featured ? "text-white/60" : "text-[#5a4a3a]/60"}`}>
                      {plan.originalPrice}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`font-serif font-bold text-4xl ${plan.featured ? "text-amber-300" : "text-[#6b5647]"}`}
                    >
                      {plan.blackFridayPrice}
                    </span>
                  </div>
                  <p className={`text-xs ${plan.featured ? "text-white/70" : "text-[#5a4a3a]/60"}`}>
                    Promoção válida até 30/11
                  </p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check
                        className={`w-5 h-5 shrink-0 mt-0.5 ${plan.featured ? "text-amber-300" : "text-[#8b7355]"}`}
                      />
                      <span className={`text-sm ${plan.featured ? "text-white/90" : "text-[#5a4a3a]/70"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={`w-full rounded-full py-6 text-base font-medium ${
                    plan.featured
                      ? "bg-white text-[#5a4a3a] hover:bg-white/90"
                      : plan.popular
                        ? "bg-[#8b7355] text-white hover:bg-[#6b5647]"
                        : "bg-[#8b7355] text-white hover:bg-[#6b5647]"
                  }`}
                >
                  <Link href="#contato">Garantir Minha Vaga</Link>
                </Button>
              </div>
            ))}
          </div>

          {/* Payment Info */}
          <div className="p-10 bg-white rounded-[2rem] shadow-lg border border-[#e5ddd5]">
            <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              <div className="w-16 h-16 rounded-full bg-[#8b7355]/10 flex items-center justify-center shrink-0">
                <CreditCard className="w-8 h-8 text-[#6b5647]" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="font-serif font-bold text-xl text-[#3d2f24]">Formas de Pagamento</h3>
                <p className="text-[#5a4a3a]/80">
                  Pagamento via <span className="font-semibold text-[#3d2f24]">PIX</span> ou{" "}
                  <span className="font-semibold text-[#3d2f24]">cartão de crédito</span> (até 2x sem juros ou até 12x
                  com taxa da operadora).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
