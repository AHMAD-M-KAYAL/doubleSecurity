"use client"

import { LanguageProvider, useLanguage } from "@/components/language-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { AnimatedText } from "@/components/animated-text"
import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Twitter, Mail } from "lucide-react"

function TeamPage() {
  const { t } = useLanguage()

  const teamImages = [
    "/professional-middle-eastern-man-ceo-in-suit-portra.jpg",
    "/professional-dutch-woman-operations-director-portr.jpg",
    "/professional-middle-eastern-man-training-manager-p.jpg",
    "/placeholder.svg?height=400&width=400",
    "/placeholder.svg?height=400&width=400",
    "/placeholder.svg?height=400&width=400",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15)_0%,transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <AnimatedText
              text={t.team.title}
              type="word"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            />
            <AnimatedText text={t.team.subtitle} type="fade" delay={300} className="text-lg text-muted-foreground" />
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.team.members.map((member, index) => (
              <Card
                key={index}
                className="bg-card border-border overflow-hidden group opacity-0 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={teamImages[index] || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href="#"
                      className="h-10 w-10 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:text-primary transition-colors"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="#"
                      className="h-10 w-10 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:text-primary transition-colors"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                    <a
                      href="#"
                      className="h-10 w-10 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:text-primary transition-colors"
                    >
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary text-sm mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Photo - Updated for security careers */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="/placeholder.svg?height=500&width=1200"
              alt="Double Security Team"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent flex items-center">
              <div className="p-8 md:p-12 max-w-lg">
                <h2 className="text-3xl font-bold text-foreground mb-4">Join Our Team</h2>
                <p className="text-muted-foreground mb-6">
                  We're always looking for certified security professionals to join our growing team. Competitive
                  salary, training opportunities, and career growth.
                </p>
                <a href="/contact" className="text-primary hover:underline font-medium">
                  View Open Positions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  )
}

export default function Team() {
  return (
    <LanguageProvider>
      <TeamPage />
    </LanguageProvider>
  )
}
