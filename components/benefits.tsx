import Link from "next/link"
import { TrendingUp, Clock, Heart, Target, ShieldCheck, Smartphone, ArrowRight } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"

const benefits = [
  {
    icon: TrendingUp,
    title: "Resultados Comprovados",
    description: "Metodologia baseada em ciência com resultados mensuráveis e acompanhamento de evolução."
  },
  {
    icon: Clock,
    title: "Flexibilidade",
    description: "Atendimento presencial em Goiânia ou online para todo o Brasil, nos horários que melhor se encaixam na sua rotina."
  },
  {
    icon: Heart,
    title: "Sem Dietas Restritivas",
    description: "Planos alimentares equilibrados que respeitam suas preferências e não restringem alimentos que você ama."
  },
  {
    icon: Target,
    title: "Foco no Seu Objetivo",
    description: "Estratégias personalizadas para emagrecimento, ganho de massa, performance ou qualidade de vida."
  },
  {
    icon: ShieldCheck,
    title: "Acompanhamento Seguro",
    description: "Avaliação completa de exames, saúde intestinal e necessidade de suplementação com responsabilidade."
  },
  {
    icon: Smartphone,
    title: "Tecnologia a Seu Favor",
    description: "Acesso ao App Dietbox com diário alimentar, alertas de hidratação e lembrete de refeições."
  }
]

export function Benefits() {
  return (
    <section className="py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Benefícios
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance">
              Por que escolher meu acompanhamento?
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Mais do que prescrever dietas, meu objetivo é transformar sua 
              relação com a alimentação de forma positiva e duradoura.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <ScrollAnimation key={benefit.title} delay={index * 100}>
              <div
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover-lift h-full"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <benefit.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* CTA */}
        <ScrollAnimation delay={600}>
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
