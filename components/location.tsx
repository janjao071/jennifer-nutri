import Link from "next/link"
import { MapPin, Clock, Phone, Video } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"
const ADDRESS = "Condomínio Inove Intelligent Place, Av. T-9, 2310, Jardim América, Goiânia - GO"
const MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.9066547!2d-49.2636!3d-16.6869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef11553e6d8d9%3A0x2f3e5e3e3e3e3e3e!2sAv.%20T-9%2C%202310%20-%20Jardim%20Am%C3%A9rica%2C%20Goi%C3%A2nia%20-%20GO!5e0!3m2!1spt-BR!2sbr!4v1234567890"
const MAPS_LINK = "https://maps.google.com/?q=Av.+T-9,+2310,+Jardim+America,+Goiania+-+GO"

export function Location() {
  return (
    <section id="localizacao" className="py-24 lg:py-36 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Localização e Atendimento
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance">
              Atendimento presencial e online
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Escolha a modalidade que melhor se adapta à sua rotina. 
              Atendo presencialmente em Goiânia e online para todo o Brasil.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Presencial */}
          <ScrollAnimation delay={100}>
            <div className="bg-background rounded-3xl p-8 lg:p-10 border border-border hover-lift h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  Atendimento Presencial
                </h3>
              </div>
              
              <div className="space-y-4 mb-8">
                <div>
                  <p className="font-medium text-foreground">Condomínio Inove Intelligent Place</p>
                  <p className="text-muted-foreground">
                    Av. T-9, 2310, Jardim América
                  </p>
                  <p className="text-muted-foreground">Goiânia - GO</p>
                </div>
                
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Segunda a Sexta, 8h às 18h</span>
                </div>
                
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary" />
                  <Link 
                    href={WHATSAPP_LINK} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    WhatsApp para agendamento
                  </Link>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="aspect-video bg-accent rounded-2xl overflow-hidden relative">
                <iframe
                  src={MAPS_EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização do consultório"
                  className="absolute inset-0"
                />
                <Link
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-sm text-foreground text-sm px-4 py-2 rounded-full hover:bg-background transition-colors flex items-center gap-2 shadow-md"
                >
                  <MapPin className="w-4 h-4" />
                  Abrir no Google Maps
                </Link>
              </div>

              <Link
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-[1.02]"
              >
                Agendar Consulta Presencial
              </Link>
            </div>
          </ScrollAnimation>

          {/* Online */}
          <ScrollAnimation delay={200}>
            <div className="bg-background rounded-3xl p-8 lg:p-10 border border-border hover-lift h-full flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Video className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  Atendimento Online
                </h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                Atendo pacientes de todo o Brasil através de videochamada. 
                A consulta online é tão completa quanto a presencial, com a 
                comodidade de você estar no conforto da sua casa.
              </p>

              <div className="space-y-4 mb-8 flex-1">
                <div className="p-4 rounded-xl bg-accent">
                  <p className="font-medium text-foreground mb-2">Como funciona?</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Agendamento via WhatsApp
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Questionário pré-consulta online
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Consulta por videochamada (Google Meet)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Avaliação antropométrica por fotos
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Plano alimentar enviado em 24h
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-primary/5 rounded-2xl p-6 text-center">
                <p className="text-lg font-medium text-foreground mb-2">
                  Pronto para começar?
                </p>
                <p className="text-muted-foreground text-sm mb-4">
                  Entre em contato pelo WhatsApp e agende sua consulta
                </p>
                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-[1.02]"
                >
                  <Phone className="w-4 h-4" />
                  Agendar Consulta Online
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
