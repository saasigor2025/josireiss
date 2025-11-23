import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock, Laptop, User, Users } from "lucide-react"

export function ScheduleSection() {
  const presentialClasses = [
    {
      location: "Florianópolis",
      date: "06 de Dezembro",
      time: "9h às 19h",
    },
    {
      location: "Santos - SP",
      date: "13 de Dezembro",
      time: "9h às 19h",
    },
    {
      location: "Porto Alegre",
      date: "17 de Janeiro",
      time: "9h às 19h",
    },
  ]

  const onlineClasses = [
    {
      type: "Online - Grupo",
      location: "Via Zoom",
      date: "24 e 25 de Janeiro",
      time: "13h30 às 18h30",
      icon: Users,
      subtitle: "1º dia teoria • 2º dia práticas",
    },
    {
      type: "Online - Individual",
      location: "Aulas Gravadas + Encontro ao Vivo",
      date: "A partir de 1º de Dezembro",
      time: "Horários pré-combinados",
      icon: User,
    },
  ]

  return (
    <section id="turmas" className="relative py-20 lg:py-32 bg-[#f5f1ed]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-[#c9b8a8]/20 blob animate-float-slow" />
        <div className="absolute bottom-1/3 right-20 w-80 h-80 rounded-full bg-[#d4c4b0]/20 blob animate-float" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8b7355]/10 text-[#5a4a3a] text-sm font-medium uppercase tracking-wider">
              Agenda
            </div>
            <h2 className="font-serif font-bold text-5xl md:text-6xl text-[#3d2f24]">Próximas Turmas</h2>
            <p className="text-lg text-[#5a4a3a]/80 leading-relaxed">
              As turmas são pequenas e as vagas são limitadas. Garante a tua inscrição agora!
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <MapPin className="w-7 h-7 text-[#6b5647]" />
              <h3 className="font-serif font-bold text-2xl md:text-3xl text-[#3d2f24]">Turmas Presenciais</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {presentialClasses.map((classInfo, index) => (
                <div
                  key={index}
                  className="p-8 space-y-6 bg-white rounded-[2rem] shadow-lg hover:shadow-xl transition-all duration-300 card-3d border border-[#e5ddd5]"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 rounded-full bg-[#8b7355]/10 flex items-center justify-center">
                      <MapPin className="w-7 h-7 text-[#6b5647]" />
                    </div>
                    <Badge className="bg-[#8b7355]/10 text-[#5a4a3a] hover:bg-[#8b7355]/20 border-none">
                      Presencial
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-serif font-bold text-2xl text-[#3d2f24]">{classInfo.location}</h4>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-[#5a4a3a]/70">
                        <Calendar className="w-5 h-5 text-[#8b7355]" />
                        <span>{classInfo.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[#5a4a3a]/70">
                        <Clock className="w-5 h-5 text-[#8b7355]" />
                        <span>{classInfo.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Laptop className="w-7 h-7 text-[#6b5647]" />
              <h3 className="font-serif font-bold text-2xl md:text-3xl text-[#3d2f24]">Turmas Online</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {onlineClasses.map((classInfo, index) => (
                <div
                  key={index}
                  className="p-8 space-y-6 bg-white rounded-[2rem] shadow-lg hover:shadow-xl transition-all duration-300 card-3d border border-[#e5ddd5]"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 rounded-full bg-[#8b7355]/10 flex items-center justify-center">
                      <classInfo.icon className="w-7 h-7 text-[#6b5647]" />
                    </div>
                    <Badge className="bg-[#8b7355]/10 text-[#5a4a3a] hover:bg-[#8b7355]/20 border-none">
                      {classInfo.type}
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-serif font-bold text-xl text-[#3d2f24]">{classInfo.location}</h4>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-[#5a4a3a]/70">
                        <Calendar className="w-5 h-5 text-[#8b7355]" />
                        <span>{classInfo.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[#5a4a3a]/70">
                        <Clock className="w-5 h-5 text-[#8b7355]" />
                        <span>{classInfo.time}</span>
                      </div>
                    </div>

                    {classInfo.subtitle && (
                      <p className="text-sm text-[#5a4a3a]/60 italic pt-3 border-t border-[#e5ddd5]">
                        {classInfo.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info Card */}
          <div className="p-8 bg-gradient-to-br from-[#8b7355]/10 to-[#a89080]/10 border-2 border-[#c9b8a8]/30 rounded-[2rem] text-center max-w-3xl mx-auto">
            <p className="text-[#5a4a3a]/80 leading-relaxed text-lg">
              <span className="font-semibold text-[#3d2f24]">Importante:</span> As turmas são pequenas, portanto as
              vagas são limitadas. Se tiveres alguma dúvida ou quiseres que eu te envie o link de pagamento para
              garantir a tua vaga, é só me chamar!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
