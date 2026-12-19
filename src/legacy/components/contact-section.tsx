"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formState)
    // Reset form
    setFormState({ name: "", email: "", message: "" })
    // Show success message
    alert("Vielen Dank für Ihre Nachricht! Wir werden uns bald bei Ihnen melden.")
  }

  return (
    <section id="contact" className="py-20 section-alternate">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">Kontaktieren Sie uns</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-muted-foreground">
            Haben Sie Fragen zu unserem Hof oder Interesse an einem Besuch? Nehmen Sie Kontakt mit uns auf!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-4xl font-bold mb-6">Senden Sie uns eine Nachricht</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  placeholder="Ihr Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  E-Mail
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  placeholder="Ihre E-Mail"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Nachricht
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  placeholder="Ihre Nachricht"
                  rows={5}
                />
              </div>

              <Button type="submit" className="w-full">
                Nachricht senden
              </Button>
            </form>
          </div>

          <div>
            <h3 className="text-4xl font-bold mb-6">Kontaktinformationen</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-2xl font-bold mb-1">Adresse</h4>
                  <p className="text-muted-foreground">
                    Terra Fortuna Permakultur-Hof
                    <br />
                    Via Example 123
                    <br />
                    6600 Locarno
                    <br />
                    Tessin, Schweiz
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-2xl font-bold mb-1">Telefon</h4>
                  <p className="text-muted-foreground">+41 123 456 789</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-2xl font-bold mb-1">E-Mail</h4>
                  <p className="text-muted-foreground">info@terrafortuna.ch</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-2xl font-bold mb-1">Besuchszeiten</h4>
                  <p className="text-muted-foreground">
                    Montag - Freitag: 9:00 - 17:00
                    <br />
                    Samstag: 10:00 - 15:00
                    <br />
                    Sonntag: Geschlossen
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-background rounded-lg shadow-sm">
              <h4 className="text-2xl font-bold mb-2">Hofführungen</h4>
              <p className="text-muted-foreground mb-4">
                Wir bieten geführte Touren durch unseren Permakultur-Hof an. Bitte kontaktieren Sie uns im Voraus, um
                einen Besuch zu planen.
              </p>
              <Button variant="outline" className="w-full">
                Führung planen
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
