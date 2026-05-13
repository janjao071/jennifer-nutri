"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <ScrollAnimation>
              <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
                Nutricionista Clínica e Esportiva
              </p>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground leading-tight text-balance">
                Transforme sua saúde através da{" "}
                <span className="text-primary">alimentação</span>
              </h1>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
                Acompanhamento nutricional personalizado para você alcançar seus 
                objetivos de forma saudável e sustentável. Atendimento presencial 
                em Goiânia e online para todo o Brasil.
              </p>
            </ScrollAnimation>
            <ScrollAnimation delay={300}>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all hover:gap-3 hover:scale-[1.02]"
                >
                  Agendar Consulta
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#planos"
                  className="inline-flex items-center justify-center gap-2 border-2 border-border text-foreground px-8 py-4 rounded-full font-medium hover:bg-accent transition-colors"
                >
                  Ver Planos
                </Link>
              </div>
            </ScrollAnimation>
            
            {/* Stats */}
            <ScrollAnimation delay={400}>
              <div className="mt-12 flex gap-8 lg:gap-12">
                <div>
                  <p className="font-serif text-3xl lg:text-4xl font-semibold text-primary">500+</p>
                  <p className="text-sm text-muted-foreground mt-1">Pacientes atendidos</p>
                </div>
                <div>
                  <p className="font-serif text-3xl lg:text-4xl font-semibold text-primary">5+</p>
                  <p className="text-sm text-muted-foreground mt-1">Anos de experiência</p>
                </div>
                <div>
                  <p className="font-serif text-3xl lg:text-4xl font-semibold text-primary">98%</p>
                  <p className="text-sm text-muted-foreground mt-1">Satisfação</p>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          {/* Image Placeholder */}
          <ScrollAnimation delay={200} className="order-1 lg:order-2">
            <div className="relative">
              <div className="aspect-[4/5] bg-accent rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="font-serif text-4xl text-primary">JD</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Foto profissional em breve
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
