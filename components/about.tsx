import Link from "next/link"
import { Heart, Award, Users, Sparkles, ArrowRight } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"

const features = [
  {
    icon: Heart,
    title: "Atendimento Humanizado",
    description: "Cada paciente é único. Desenvolvo planos alimentares respeitando suas preferências, rotina e objetivos."
  },
  {
    icon: Award,
    title: "Formação Qualificada",
    description: "Nutricionista registrada no CRN 1 28313, com especialização em nutrição clínica e esportiva."
  },
  {
    icon: Users,
    title: "Suporte Contínuo",
    description: "Acompanhamento diário via WhatsApp e App Dietbox para tirar dúvidas e manter você motivado."
  },
  {
    icon: Sparkles,
    title: "Resultados Reais",
    description: "Métodos baseados em ciência para garantir resultados sustentáveis e duradouros."
  }
]

export function About() {
  return (
    <section id="sobre" className="py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <ScrollAnimation>
            <div className="relative">
              <div className="aspect-square bg-accent rounded-3xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="font-serif text-3xl text-primary">JD</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Foto em breve
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative card */}
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-lg border border-border max-w-xs">
                <p className="font-serif text-lg text-foreground">
                  {'"Acredito que a nutrição é a base para uma vida plena e saudável."'}
                </p>
                <p className="text-sm text-primary mt-2 font-medium">— Jennifer Domingues</p>
              </div>
            </div>
          </ScrollAnimation>

          {/* Content */}
          <div>
            <ScrollAnimation>
              <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
                Sobre Mim
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance">
                Sua jornada de transformação começa aqui
              </h2>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Sou a Jennifer Domingues, nutricionista apaixonada por ajudar pessoas 
                a alcançarem seus objetivos através da alimentação. Meu trabalho vai 
                além de prescrever dietas — busco entender sua história, suas necessidades 
                e criar um plano que se encaixe perfeitamente na sua vida.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Atendo pacientes que buscam emagrecimento, ganho de massa muscular, 
                melhora da qualidade de vida e praticantes de atividade física que 
                desejam otimizar sua performance.
              </p>
            </ScrollAnimation>
            
            {/* Features Grid */}
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <ScrollAnimation key={feature.title} delay={150 + index * 50}>
                  <div className="flex gap-4 group">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <feature.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>

            {/* CTA */}
            <ScrollAnimation delay={400}>
              <div className="mt-10">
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
        </div>
      </div>
    </section>
  )
}
