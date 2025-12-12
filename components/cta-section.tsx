"use client"

import { useLanguage } from "@/components/language-context"
import { Button } from "@/components/ui/button"
import { AnimatedText } from "@/components/animated-text"
import Link from "next/link"
import { ArrowRight, Users } from "lucide-react"

export function CTASection() {
  const { t } = useLanguage()

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-primary/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1)_0%,transparent_70%)]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="flex justify-center mb-6">
          <div className="relative animate-pulse-glow rounded-full p-4 bg-primary/10">
            <Users className="h-12 w-12 text-primary" />
          </div>
        </div>

        <AnimatedText
          text={t.cta.title}
          type="slide"
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance"
        />

        <AnimatedText text={t.cta.subtitle} type="fade" delay={200} className="text-lg text-muted-foreground mb-8" />

        <Link href="/contact">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 group">
            {t.cta.button}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </section>
  )
}
