import Link from "next/link"
import { Check, Star, ArrowRight } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"

const plans = [
  {
    name: "START",
    description: "Ideal para quem quer começar",
    price: "250",
    installments: null,
    features: [
      "1 consulta presencial ou online",
      "30 dias de suporte online bônus",
      "Plano alimentar personalizado",
      "Questionário pré-consulta",
      "Avaliação antropométrica"
    ],
    highlight: false
  },
  {
    name: "BASE",
    description: "Mais popular",
    price: "675",
    installments: "3x de R$ 239,67",
    features: [
      "3 consultas presenciais ou online",
      "Intervalo de 30 dias entre consultas",
      "Suporte online até fim do plano",
      "Plano alimentar personalizado",
      "Ajustes conforme evolução",
      "Avaliação de suplementos"
    ],
    highlight: true
  },
  {
    name: "EVOLUÇÃO",
    description: "Para resultados consistentes",
    price: "1.275",
    installments: "6x de R$ 231,68",
    features: [
      "6 consultas presenciais ou online",
      "Intervalo de 30 dias entre consultas",
      "Suporte online até fim do plano",
      "Plano alimentar personalizado",
      "Ajustes conforme evolução",
      "Avaliação completa de saúde"
    ],
    highlight: false
  },
  {
    name: "TRANSFORMAÇÃO",
    description: "Acompanhamento completo",
    price: "2.100",
    installments: "12x de R$ 199,77",
    features: [
      "12 consultas presenciais",
      "Intervalo de 30 dias entre consultas",
      "Suporte online até fim do plano",
      "Plano alimentar personalizado",
      "Acompanhamento de longo prazo",
      "Resultados duradouros garantidos"
    ],
    highlight: false
  }
]

export function Plans() {
  return (
    <section id="planos" className="py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Planos de Acompanhamento
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance">
              Escolha o plano ideal para você
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Para o agendamento, é necessário um sinal de R$ 100,00. Em caso de 
              desmarcação com até 48h de antecedência, o valor poderá ser reembolsado.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <ScrollAnimation key={plan.name} delay={index * 100}>
              <div
                className={`relative p-8 rounded-2xl border transition-all duration-300 h-full flex flex-col hover-lift ${
                  plan.highlight
                    ? "bg-primary text-primary-foreground border-primary shadow-xl scale-105"
                    : "bg-card border-border hover:border-primary/30"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-card text-primary text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 fill-primary" />
                    Mais Popular
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className={`font-serif text-xl font-semibold ${plan.highlight ? "text-primary-foreground" : "text-foreground"}`}>
                    Plano {plan.name}
                  </h3>
                  <p className={`text-sm mt-1 ${plan.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-sm ${plan.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>R$</span>
                    <span className={`font-serif text-4xl font-semibold ${plan.highlight ? "text-primary-foreground" : "text-foreground"}`}>
                      {plan.price}
                    </span>
                  </div>
                  {plan.installments && (
                    <p className={`text-sm mt-1 ${plan.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      ou {plan.installments}
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlight ? "text-primary-foreground" : "text-primary"}`} />
                      <span className={`text-sm ${plan.highlight ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`${WHATSAPP_LINK}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center py-3 rounded-full font-medium transition-all hover:scale-[1.02] ${
                    plan.highlight
                      ? "bg-card text-primary hover:bg-card/90"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  Escolher Plano
                </Link>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Consultoria */}
        <ScrollAnimation delay={400}>
          <div className="mt-20 bg-accent rounded-3xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground">
                  Consultoria Online
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Não tem disponibilidade para acompanhamento contínuo? A consultoria 
                  é perfeita para você! Inclui plano alimentar 100% personalizado, 
                  acesso ao app, 1 ajuste em 30 dias, guia de compras e lista de equivalentes.
                </p>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="w-5 h-5 text-primary" />
                    Formulário detalhado sobre seus objetivos
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="w-5 h-5 text-primary" />
                    Entrega do plano em até 24h
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="w-5 h-5 text-primary" />
                    Acesso ao APP com diário alimentar
                  </li>
                </ul>
              </div>
              <div className="text-center lg:text-right">
                <p className="text-sm text-muted-foreground mb-2">Investimento</p>
                <p className="font-serif text-5xl font-semibold text-foreground">
                  R$ 187<span className="text-2xl">,00</span>
                </p>
                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-[1.02] hover:gap-3 mt-6"
                >
                  Quero a Consultoria
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
