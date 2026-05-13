import Link from "next/link"
import { Scale, Dumbbell, Activity, Apple, ArrowRight } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"

const services = [
  {
    icon: Scale,
    title: "Emagrecimento",
    description: "Plano alimentar personalizado para perda de peso de forma saudável, sem dietas restritivas e com foco em resultados duradouros."
  },
  {
    icon: Dumbbell,
    title: "Ganho de Massa Muscular",
    description: "Estratégias nutricionais específicas para hipertrofia, com ajuste de macronutrientes e timing nutricional adequado."
  },
  {
    icon: Activity,
    title: "Melhora da Qualidade de Vida",
    description: "Orientações para uma alimentação equilibrada que promova bem-estar, energia e prevenção de doenças."
  },
  {
    icon: Apple,
    title: "Nutrição Esportiva",
    description: "Acompanhamento para atletas e praticantes de atividade física que buscam melhorar performance e recuperação."
  }
]

export function Services() {
  return (
    <section id="servicos" className="py-24 lg:py-36 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Serviços
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance">
              Atendimento especializado para seus objetivos
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Cada pessoa tem necessidades únicas. Por isso, ofereço diferentes 
              abordagens nutricionais para atender você da melhor forma possível.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ScrollAnimation key={service.title} delay={index * 100}>
              <Link
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-background p-8 rounded-2xl border border-border hover:border-primary/30 hover-lift block h-full"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Agendar consulta</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </ScrollAnimation>
          ))}
        </div>

        {/* CTA */}
        <ScrollAnimation delay={400}>
          <div className="mt-16 text-center">
            <Link
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all hover:gap-3 hover:scale-[1.02]"
            >
              Agendar Consulta
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
