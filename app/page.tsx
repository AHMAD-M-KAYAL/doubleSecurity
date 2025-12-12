"use client"

import { LanguageProvider, useLanguage } from "@/components/language-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { AnimatedText } from "@/components/animated-text"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Shield, Users, Eye, KeyRound, Siren, CalendarCheck, ArrowRight, CheckCircle, Play } from "lucide-react"

function HomePage() {
  const { t } = useLanguage()

  const features = [
    { icon: Users, ...t.features.feature1 },
    { icon: Shield, ...t.features.feature2 },
    { icon: KeyRound, ...t.features.feature3 },
    { icon: Eye, ...t.features.feature4 },
    { icon: Siren, ...t.features.feature5 },
    { icon: CalendarCheck, ...t.features.feature6 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15)_0%,transparent_50%)]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span className="text-sm text-primary font-medium">{t.hero.badge}</span>
              </div>

              <AnimatedText
                text={t.hero.title}
                type="word"
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance"
              />

              <AnimatedText
                text={t.hero.subtitle}
                type="fade"
                delay={400}
                className="text-lg text-muted-foreground mb-8 max-w-lg"
              />

              <div className="flex flex-wrap gap-4 mb-12">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 group">
                    {t.hero.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 border-border text-foreground hover:bg-secondary bg-transparent"
                  >
                    <Play className="h-4 w-4" />
                    {t.hero.ctaSecondary}
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="opacity-0 animate-slide-up animate-delay-100" style={{ animationFillMode: "forwards" }}>
                  <div className="text-3xl font-bold text-primary">{t.hero.stat1}</div>
                  <div className="text-sm text-muted-foreground">{t.hero.stat1Label}</div>
                </div>
                <div className="opacity-0 animate-slide-up animate-delay-200" style={{ animationFillMode: "forwards" }}>
                  <div className="text-3xl font-bold text-primary">{t.hero.stat2}</div>
                  <div className="text-sm text-muted-foreground">{t.hero.stat2Label}</div>
                </div>
                <div className="opacity-0 animate-slide-up animate-delay-300" style={{ animationFillMode: "forwards" }}>
                  <div className="text-3xl font-bold text-primary">{t.hero.stat3}</div>
                  <div className="text-sm text-muted-foreground">{t.hero.stat3Label}</div>
                </div>
              </div>
            </div>

            {/* Right Image - Updated to security guard image */}
            <div className="relative hidden lg:block">
              <div className="relative animate-float">
                <img
                  src="/professional-security-guard-in-uniform-standing-at.jpg"
                  alt="Professional Security Guard"
                  className="rounded-2xl shadow-2xl shadow-primary/20"
                />
                <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">Location Secured</div>
                      <div className="text-xs text-muted-foreground">All clear</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm text-foreground font-medium">24/7 Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section - Updated to relevant clients */}
      <section className="py-16 border-y border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-muted-foreground text-sm mb-8">Trusted by leading organizations</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            {["COA", "Gemeente Amsterdam", "ProRail", "Schiphol", "NS"].map((company) => (
              <div
                key={company}
                className="text-xl md:text-2xl font-bold text-muted-foreground hover:text-foreground transition-colors"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <AnimatedText
              text={t.features.title}
              type="slide"
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            />
            <AnimatedText
              text={t.features.subtitle}
              type="fade"
              delay={200}
              className="text-lg text-muted-foreground"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 group opacity-0 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
              >
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Image Section - Updated to security team image */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img src="/professional-security-team-in-uniforms-standing-to.jpg" alt="Security Team" className="rounded-2xl shadow-xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-2xl" />
            </div>
            <div>
              <AnimatedText
                text="Certified Guards Dedicated to Your Safety"
                type="slide"
                className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              />
              <p className="text-muted-foreground mb-6">
                Our team of certified security professionals (Objectbeveiligers) brings years of experience in
                protecting buildings, facilities, and people. We specialize in COA facility security with trained
                personnel who understand intercultural communication and de-escalation techniques.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "24/7 Professional Security Presence",
                  "Trained in De-escalation & First Aid",
                  "Intercultural Communication Skills",
                  "Full Insurance & Certification",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/team">
                <Button
                  variant="outline"
                  className="gap-2 border-border text-foreground hover:bg-secondary bg-transparent"
                >
                  Meet Our Team
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Updated to physical security testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <AnimatedText
              text="What Our Clients Say"
              type="slide"
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Double Security has been an invaluable partner for our COA facilities. Their guards are professional, respectful, and handle difficult situations with great skill.",
                author: "Jan Vermeer",
                role: "Facility Manager, COA",
                image: "/professional-dutch-man-in-suit-portrait.jpg",
              },
              {
                quote:
                  "We've been working with Double Security for 3 years. Their reliability and professionalism are unmatched. Our building has never felt safer.",
                author: "Sandra Bakker",
                role: "Property Manager, Bouwinvest",
                image: "/professional-dutch-woman-business-portrait.jpg",
              },
              {
                quote:
                  "The intercultural training their guards receive makes a real difference. They treat everyone with respect while maintaining security.",
                author: "Ahmed Hassan",
                role: "Director, Social Housing Foundation",
                image: "/professional-middle-eastern-man-portrait-business.jpg",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="bg-card border-border p-6">
                <CardContent className="p-0">
                  <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.author}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  )
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  )
}
