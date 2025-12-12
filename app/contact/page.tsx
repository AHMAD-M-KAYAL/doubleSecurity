"use client"

import type React from "react"

import { useState } from "react"
import { LanguageProvider, useLanguage } from "@/components/language-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedText } from "@/components/animated-text"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react"

function ContactPage() {
  const { t } = useLanguage()
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15)_0%,transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <AnimatedText
              text={t.contact.title}
              type="word"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            />
            <AnimatedText text={t.contact.subtitle} type="fade" delay={300} className="text-lg text-muted-foreground" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">{t.contact.form.name}</label>
                      <Input required className="bg-secondary border-border" placeholder="Jan de Vries" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">{t.contact.form.email}</label>
                      <Input
                        type="email"
                        required
                        className="bg-secondary border-border"
                        placeholder="jan@bedrijf.nl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">{t.contact.form.company}</label>
                    <Input className="bg-secondary border-border" placeholder="Uw Organisatie" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">{t.contact.form.message}</label>
                    <Textarea
                      required
                      rows={5}
                      className="bg-secondary border-border resize-none"
                      placeholder="Vertel ons over uw beveiligingsbehoeften..."
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                    disabled={isSubmitted}
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        {t.contact.form.submit}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-8">{t.contact.info.title}</h3>

              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Address</h4>
                    <p className="text-muted-foreground">{t.contact.info.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                    <p className="text-muted-foreground">{t.contact.info.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    <p className="text-muted-foreground">{t.contact.info.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Availability</h4>
                    <p className="text-muted-foreground">{t.contact.info.hours}</p>
                  </div>
                </div>
              </div>

              {/* Map - Updated map image */}
              <div className="rounded-xl overflow-hidden">
                <img
                  src="/placeholder.svg?height=300&width=500"
                  alt="Office Location"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices - Updated office images for Netherlands */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Offices</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { city: "Amsterdam", country: "Netherlands (HQ)", image: "/placeholder.svg?height=200&width=300" },
              { city: "Rotterdam", country: "Netherlands", image: "/placeholder.svg?height=200&width=300" },
              { city: "Utrecht", country: "Netherlands", image: "/placeholder.svg?height=200&width=300" },
            ].map((office, index) => (
              <Card key={index} className="bg-card border-border overflow-hidden group">
                <img
                  src={office.image || "/placeholder.svg"}
                  alt={office.city}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <CardContent className="p-4">
                  <h3 className="font-semibold text-foreground">{office.city}</h3>
                  <p className="text-sm text-muted-foreground">{office.country}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default function Contact() {
  return (
    <LanguageProvider>
      <ContactPage />
    </LanguageProvider>
  )
}
