"use client"

import { LanguageProvider, useLanguage } from "@/components/language-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { AnimatedText } from "@/components/animated-text"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Shield, UserCheck, Car, CheckCircle, ArrowRight } from "lucide-react"

function ServicesPage() {
  const { t } = useLanguage()

  const services = [
    { icon: Users, ...t.services.service1 },
    { icon: Shield, ...t.services.service2 },
    { icon: UserCheck, ...t.services.service3 },
    { icon: Car, ...t.services.service4 },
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
              text={t.services.title}
              type="word"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            />
            <AnimatedText
              text={t.services.subtitle}
              type="fade"
              delay={300}
              className="text-lg text-muted-foreground"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 group opacity-0 animate-slide-up overflow-hidden"
                style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                      <p className="text-muted-foreground mb-6">{service.description}</p>
                      <ul className="grid grid-cols-2 gap-2 mb-6">
                        {service.features.map((feature: string, fIndex: number) => (
                          <li key={fIndex} className="flex items-center gap-2 text-sm text-foreground">
                            <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button
                        variant="outline"
                        className="gap-2 border-border text-foreground hover:bg-secondary group/btn bg-transparent"
                      >
                        Learn More
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Updated for physical security process */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <AnimatedText
              text="Our Security Process"
              type="slide"
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            />
            <p className="text-muted-foreground">A systematic approach to protecting your property</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Site Assessment",
                description: "We evaluate your location, identify risks, and understand your specific security needs.",
              },
              {
                step: "02",
                title: "Custom Plan",
                description: "Develop a tailored security plan with the right number of guards and coverage hours.",
              },
              {
                step: "03",
                title: "Team Deployment",
                description: "Deploy trained, certified security guards who know your facility and protocols.",
              },
              {
                step: "04",
                title: "Ongoing Support",
                description: "Regular reporting, quality checks, and 24/7 management support.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="relative opacity-0 animate-slide-up"
                style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
              >
                <div className="text-6xl font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Images - Updated images for physical security */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden group">
              <img
                src="/security-guards-at-control-room-monitoring-cctv-sc.jpg"
                alt="Security Control Room"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-bold text-foreground mb-1">24/7 Security Operations</h3>
                <p className="text-muted-foreground text-sm">Always watching, always protecting</p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group">
              <img
                src="/security-guard-doing-access-control-checking-id-at.jpg"
                alt="Access Control"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-bold text-foreground mb-1">Access Control</h3>
                <p className="text-muted-foreground text-sm">Professional entry management</p>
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

export default function Services() {
  return (
    <LanguageProvider>
      <ServicesPage />
    </LanguageProvider>
  )
}
