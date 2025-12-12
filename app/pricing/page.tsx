"use client"

import { useState } from "react"
import { LanguageProvider, useLanguage } from "@/components/language-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedText } from "@/components/animated-text"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

function PricingPage() {
  const { t } = useLanguage()
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    { ...t.pricing.starter, featured: false },
    { ...t.pricing.professional, featured: true },
    { ...t.pricing.enterprise, featured: false },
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
              text={t.pricing.title}
              type="word"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            />
            <AnimatedText
              text={t.pricing.subtitle}
              type="fade"
              delay={300}
              className="text-lg text-muted-foreground mb-8"
            />

            {/* Toggle */}
            <div className="flex items-center justify-center gap-4">
              <span className={`text-sm ${!isYearly ? "text-foreground" : "text-muted-foreground"}`}>
                {t.pricing.monthly}
              </span>
              <Switch checked={isYearly} onCheckedChange={setIsYearly} />
              <span className={`text-sm ${isYearly ? "text-foreground" : "text-muted-foreground"}`}>
                {t.pricing.yearly}
                <span className="ml-2 text-xs text-primary">-10%</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative bg-card border-border opacity-0 animate-slide-up ${
                  plan.featured ? "border-primary ring-2 ring-primary/20" : ""
                }`}
                style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
              >
                {plan.featured && "popular" in plan && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    {plan.popular}
                  </div>
                )}
                <CardHeader className="text-center pb-0">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-foreground">
                      {plan.price === "Custom" || plan.price === "Op Maat" || plan.price === "Individuell"
                        ? plan.price
                        : isYearly
                          ? `€${Math.round(Number.parseInt(plan.price.replace(/[€.]/g, "")) * 0.9 * 12)}`
                          : plan.price}
                    </span>
                    {plan.period && <span className="text-muted-foreground">{isYearly ? "/year" : plan.period}</span>}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature: string, fIndex: number) => (
                      <li key={fIndex} className="flex items-start gap-3 text-sm text-foreground">
                        <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <Button
                      className={`w-full gap-2 ${
                        plan.featured
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - Updated for physical security */}
      <section className="py-24 bg-card/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "What certifications do your guards have?",
                a: "All our security guards are certified Objectbeveiligers with valid MBO Security diplomas, EHBO (first aid) certification, and are registered with the Ministry of Justice.",
              },
              {
                q: "Can we get 24/7 security coverage?",
                a: "Yes, we offer round-the-clock security services. Our Professional and Enterprise plans include 24/7 coverage with rotating guard schedules.",
              },
              {
                q: "Do you provide security for COA facilities?",
                a: "Yes, we specialize in COA facility security. Our guards are trained in intercultural communication and de-escalation techniques specific to asylum seeker centers.",
              },
              {
                q: "How quickly can you start providing services?",
                a: "For standard security needs, we can typically begin within 1-2 weeks. Emergency or urgent requests can often be accommodated within 48-72 hours.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default function Pricing() {
  return (
    <LanguageProvider>
      <PricingPage />
    </LanguageProvider>
  )
}
