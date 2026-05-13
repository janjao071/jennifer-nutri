import Link from "next/link"
import { Instagram, Mail, Phone } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

const WHATSAPP_LINK = "https://wa.me/message/2Y6EBCOIJ6HAP1"
const INSTAGRAM_LINK = "https://www.instagram.com/jenniferdominguesc"

const socialLinks = [
  { href: INSTAGRAM_LINK, icon: Instagram, label: "Instagram" },
  { href: "mailto:contato@jenniferdomingues.com.br", icon: Mail, label: "Email" },
  { href: WHATSAPP_LINK, icon: Phone, label: "WhatsApp" },
]

const footerLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#planos", label: "Planos" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#localizacao", label: "Localização" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="block mb-4">
                <span className="font-serif text-2xl font-semibold text-background">
                  Jennifer Domingues
                </span>
              </Link>
              <p className="text-background/60 text-sm mb-2">
                Nutricionista - CRN 1 28313
              </p>
              <p className="text-background/60 text-sm leading-relaxed">
                Acompanhamento nutricional personalizado para você alcançar 
                seus objetivos de forma saudável.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-background mb-4">Navegação</h4>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-background/60 hover:text-background transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-background mb-4">Contato</h4>
              <ul className="space-y-3 text-sm">
                <li className="text-background/60">
                  <span className="block text-background font-medium">Endereço</span>
                  Condomínio Inove Intelligent Place
                  <br />
                  Av. T-9, 2310, Jardim América
                  <br />
                  Goiânia - GO
                </li>
                <li>
                  <Link 
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/60 hover:text-background transition-colors"
                  >
                    <span className="block text-background font-medium">WhatsApp</span>
                    Clique para conversar
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-semibold text-background mb-4">Redes Sociais</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 hover:scale-110 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-background" />
                  </Link>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-background/60 hover:text-background transition-colors text-sm"
                >
                  <Instagram className="w-4 h-4" />
                  @jenniferdominguesc
                </Link>
              </div>
            </div>
          </div>
        </ScrollAnimation>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-background/40 text-sm">
            © {new Date().getFullYear()} Jennifer Domingues. Todos os direitos reservados.
          </p>
          <p className="text-background/40 text-sm">
            Desenvolvido com cuidado
          </p>
        </div>
      </div>
    </footer>
  )
}
