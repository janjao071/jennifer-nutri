import Link from "next/link"
import { ClipboardList, MessageCircle, Apple, CalendarCheck, Sparkles, ArrowRight } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Questionário Pré-Consulta",
    description: "Você preenche um formulário detalhado sobre seus objetivos, hábitos, rotina e alimentação antes da consulta."
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Consulta Personalizada",
    description: "Durante a consulta, avaliamos seus hábitos alimentares, perfil psicossocial, exames e realizamos avaliação antropométrica."
  },
  {
    number: "03",
    icon: Apple,
    title: "Plano Alimentar",
    description: "Em até 24h você recebe seu plano alimentar 100% personalizado, calculado de acordo com suas preferências e objetivos."
  },
  {
    number: "04",
    icon: CalendarCheck,
    title: "Acompanhamento",
    description: "Suporte diário via WhatsApp e App Dietbox para tirar dúvidas, ajustes e manter você no caminho certo."
  },
  {
    number: "05",
    icon: Sparkles,
    title: "Resultados",
    description: "Com consistência e acompanhamento, você alcança seus objetivos de forma saudável e sustentável."
  }
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 lg:py-36 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Como Funciona
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance">
              Sua jornada em 5 passos simples
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Do primeiro contato até os resultados, você terá todo o suporte 
              necessário para transformar sua alimentação e sua vida.
            </p>
          </div>
        </ScrollAnimation>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <ScrollAnimation key={step.number} delay={index * 100}>
                <div className="relative h-full">
                  {/* Step card */}
                  <div className="bg-background p-6 rounded-2xl border border-border hover:border-primary/30 hover-lift h-full">
                    {/* Number badge */}
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif text-lg font-semibold mb-4 relative z-10">
                      {step.number}
                    </div>
                    
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>

        {/* What's included */}
        <ScrollAnimation delay={500}>
          <div className="mt-20 bg-background rounded-3xl p-8 lg:p-12 border border-border">
            <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground text-center mb-10">
              O que está incluído no acompanhamento?
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Questionário pré-consulta",
                "Avaliação dos hábitos alimentares",
                "Análise do perfil psicossocial",
                "Avaliação de exames bioquímicos",
                "Avaliação da saúde intestinal",
                "Avaliação antropométrica",
                "Prescrição de suplementos",
                "Plano alimentar personalizado",
                "Suporte via WhatsApp e App"
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-accent/50 hover:bg-accent transition-colors">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 text-center">
              <Link
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all hover:gap-3 hover:scale-[1.02]"
              >
                Começar Agora
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
