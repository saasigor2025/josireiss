import {
  Brain,
  Heart,
  Sparkles,
  Eye,
  Wind,
  Users,
  Music,
  Hand,
  Flame,
  Target,
  Shield,
  Lightbulb,
  Activity,
  BookOpen,
  Waves,
  Zap,
  Coffee,
  CircleDot,
} from "lucide-react"

export function ContentSection() {
  const topics = [
    {
      icon: Sparkles,
      number: "1",
      title: "Kundalini",
      description: "Origem, história, mitos, significado espiritual, propósito do despertar e energia orgástica.",
    },
    {
      icon: Activity,
      number: "2",
      title: "Campo Energético",
      description: "Compreensão do campo energético e desenvolvimento da percepção e sensibilidade.",
    },
    {
      icon: CircleDot,
      number: "3",
      title: "Chakras",
      description: "Centros energéticos: localização, funções, correspondências e harmonização.",
    },
    {
      icon: BookOpen,
      number: "4",
      title: "Leis Herméticas",
      description: "Princípios universais que regem o fluxo energético e a manifestação.",
    },
    {
      icon: Hand,
      number: "5",
      title: "Toques de Liberação",
      description: "O toque como canal de liberação energética e movimentos das mãos.",
    },
    {
      icon: Target,
      number: "6",
      title: "Intenção",
      description: "Como a intenção direciona o fluxo energético e manifesta a cura.",
    },
    {
      icon: Eye,
      number: "7",
      title: "Glândula Pineal",
      description: "O portal da consciência e da expansão espiritual.",
    },
    {
      icon: Wind,
      number: "8",
      title: "Respiração",
      description: "Exercícios respiratórios para ativação e expansão energética.",
    },
    {
      icon: Users,
      number: "9",
      title: "Equipe de Contribuição",
      description: "Conexão com mentores e seres de luz, canalização e confiança espiritual.",
    },
    {
      icon: Music,
      number: "10",
      title: "Músicas e Frequências",
      description: "Vibrações sonoras que influenciam o campo energético e sugestões de playlists.",
    },
    {
      icon: Heart,
      number: "11",
      title: "Sensações Corporais",
      description: "O corpo como veículo de liberação, catarse e liberações emocionais.",
    },
    {
      icon: Waves,
      number: "12",
      title: "Sem Forma e Estrutura",
      description: "Sentir o que se apresenta e deixar fluir com confiança no processo.",
    },
    {
      icon: Shield,
      number: "13",
      title: "Acolhimento",
      description: "Como lidar com liberações emocionais e energéticas intensas.",
    },
    {
      icon: Brain,
      number: "14",
      title: "Meditação Guiada",
      description: "Técnicas de meditação para expansão da consciência.",
    },
    {
      icon: Coffee,
      number: "15",
      title: "Cacau Sagrado",
      description: "Planta de poder, medicina do coração e amplificador energético.",
    },
    {
      icon: Zap,
      number: "16",
      title: "Física Quântica",
      description: "Compreensão da energia sob a perspectiva da física quântica.",
    },
    {
      icon: Flame,
      number: "17",
      title: "Atendimentos Práticos",
      description: "Auto-ativação, atendimentos individuais e em grupo, online e presencial.",
    },
  ]

  return (
    <section id="conteudo" className="relative py-20 lg:py-32 bg-[#d4c4b0]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-10 w-72 h-72 rounded-full bg-[#8b7355]/10 blob animate-float-slow" />
        <div className="absolute bottom-1/4 left-10 w-64 h-64 rounded-full bg-[#a89080]/10 blob animate-float" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5a4a3a]/10 text-[#3d2f24] text-sm font-medium uppercase tracking-wider">
              Conteúdo Completo
            </div>
            <h2 className="font-serif font-bold text-5xl md:text-6xl text-[#3d2f24]">O Que Vais Aprender</h2>
            <p className="text-lg text-[#5a4a3a]/80 leading-relaxed">
              Uma formação completa e vivencial que abrange todos os aspectos necessários para compreender e facilitar o
              despertar da Kundalini de forma consciente e segura.
            </p>
          </div>

          {/* Topics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic, index) => (
              <div
                key={index}
                className="p-6 bg-white/90 backdrop-blur-sm rounded-[1.5rem] shadow-md hover:shadow-xl transition-all duration-300 card-3d border border-[#c9b8a8]"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#8b7355]/10 flex items-center justify-center shrink-0">
                    <topic.icon className="w-6 h-6 text-[#6b5647]" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-sm text-[#8b7355]">{topic.number}.</span>
                      <h3 className="font-serif font-semibold text-lg text-[#3d2f24]">{topic.title}</h3>
                    </div>
                    <p className="text-sm text-[#5a4a3a]/70 leading-relaxed">{topic.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Structure Info */}
          <div className="grid md:grid-cols-2 gap-6 pt-8">
            <div className="p-10 bg-gradient-to-br from-[#8b7355] to-[#7a6556] rounded-[2rem] text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-4 right-4 opacity-10">
                <Lightbulb className="w-24 h-24 animate-pulse-glow" />
              </div>
              <div className="space-y-4 relative z-10">
                <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Lightbulb className="w-7 h-7 text-amber-300" />
                </div>
                <h3 className="font-serif font-bold text-2xl">Duração: 12 horas</h3>
                <p className="leading-relaxed text-white/90">
                  Formação intensiva com teoria e prática, conduzida de forma personalizada para respeitar o teu ritmo e
                  campo energético único.
                </p>
              </div>
            </div>

            <div className="p-10 bg-gradient-to-br from-[#a89080] to-[#8b7355] rounded-[2rem] text-white shadow-xl relative overflow-hidden">
              <div className="absolute bottom-4 left-4 opacity-10">
                <Users className="w-24 h-24 animate-pulse-glow" />
              </div>
              <div className="space-y-4 relative z-10">
                <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Users className="w-7 h-7 text-amber-300" />
                </div>
                <h3 className="font-serif font-bold text-2xl">6 Meses de Suporte</h3>
                <p className="leading-relaxed text-white/90">
                  Acompanhamento contínuo com suporte, trocas energéticas, ativações e espaço para tirar dúvidas durante
                  todo o processo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
