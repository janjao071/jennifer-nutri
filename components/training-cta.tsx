"use client"

import Link from "next/link"
import { Dumbbell, ArrowRight } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"

export function TrainingCTA() {
  return (
    <section className="py-16 bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="bg-card rounded-2xl p-8 lg:p-10 border border-border flex flex-col lg:flex-row items-center justify-between gap-8 hover-lift">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Dumbbell className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl lg:text-2xl font-semibold text-foreground">
                  Consultoria de Treino Online
                </h3>
                <p className="text-muted-foreground mt-1">
                  Treino 100% personalizado e individual para complementar sua nutrição.
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Investimento</p>
                <p className="font-serif text-3xl font-semibold text-foreground">
                  R$ 150<span className="text-lg">,00</span>
                </p>
              </div>
              <Link
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all whitespace-nowrap flex items-center gap-2 hover:gap-3 hover:scale-[1.02]"
              >
                Saiba Mais
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
