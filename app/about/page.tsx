"use client"

import { LanguageProvider, useLanguage } from "@/components/language-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { AnimatedText } from "@/components/animated-text"
import { Card, CardContent } from "@/components/ui/card"
import { ThumbsUp, Heart, ShieldCheck } from "lucide-react"

function AboutPage() {
  const { t } = useLanguage()

  const values = [
    { icon: ThumbsUp, ...t.about.values.value1 },
    { icon: Heart, ...t.about.values.value2 },
    { icon: ShieldCheck, ...t.about.values.value3 },
  ]

  const stats = [t.about.stats.stat1, t.about.stats.stat2, t.about.stats.stat3, t.about.stats.stat4]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15)_0%,transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <AnimatedText
              text={t.about.title}
              type="word"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            />
            <AnimatedText text={t.about.subtitle} type="fade" delay={300} className="text-lg text-muted-foreground" />
          </div>
        </div>
      </section>

      {/* Story Section - Updated image */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/modern-security-company-office-building-netherland.jpg" alt="Double Security Office" className="rounded-2xl shadow-xl" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">{t.about.story.title}</h2>
              <p className="text-muted-foreground mb-4">{t.about.story.p1}</p>
              <p className="text-muted-foreground">{t.about.story.p2}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center opacity-0 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.about.values.title}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="bg-card border-border text-center opacity-0 animate-slide-up"
                style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
              >
                <CardContent className="p-8">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery - Updated images for physical security */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="/security-team-meeting-in-conference-room-professio.jpg" alt="Team Meeting" className="rounded-xl w-full h-48 object-cover" />
            <img src="/security-guard-patrol-car-at-night-parking-lot.jpg" alt="Mobile Patrol" className="rounded-xl w-full h-48 object-cover" />
            <img
              src="/security-guard-at-reception-desk-office-building-l.jpg"
              alt="Reception Security"
              className="rounded-xl w-full h-48 object-cover"
            />
            <img
              src="/security-training-session-classroom-first-aid-cpr.jpg"
              alt="Security Training"
              className="rounded-xl w-full h-48 object-cover"
            />
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  )
}

export default function About() {
  return (
    <LanguageProvider>
      <AboutPage />
    </LanguageProvider>
  )
}
