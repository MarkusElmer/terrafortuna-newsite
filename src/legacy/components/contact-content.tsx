"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Mail } from 'lucide-react'
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    addressTitle: "Adresse",
    emailTitle: "E-Mail",
    formTitle: "Senden Sie uns eine Nachricht",
    nameLabel: "Name",
    namePlaceholder: "Ihr Name",
    emailLabel: "E-Mail",
    emailPlaceholder: "Ihre E-Mail",
    messageLabel: "Nachricht",
    messagePlaceholder: "Ihre Nachricht",
    submitButton: "Nachricht senden",
    submittingButton: "Wird gesendet...",
    successMessage: "Vielen Dank für Ihre Nachricht! Wir werden uns bald bei Ihnen melden.",
    errorMessage: "Es gab einen Fehler beim Senden Ihrer Nachricht. Bitte versuchen Sie es später erneut.",
    honeypotLabel: "Website (bitte leer lassen)"
  },
  it: {
    addressTitle: "Indirizzo",
    emailTitle: "E-Mail",
    formTitle: "Inviateci un messaggio",
    nameLabel: "Nome",
    namePlaceholder: "Il vostro nome",
    emailLabel: "E-Mail",
    emailPlaceholder: "La vostra e-mail",
    messageLabel: "Messaggio",
    messagePlaceholder: "Il vostro messaggio",
    submitButton: "Invia messaggio",
    submittingButton: "Invio in corso...",
    successMessage: "Grazie per il vostro messaggio! Vi contatteremo presto.",
    errorMessage: "Si è verificato un errore durante l'invio del messaggio. Riprovate più tardi.",
    honeypotLabel: "Sito web (lasciare vuoto)"
  }
}

export function ContactContent() {
  const { language } = useLanguage()
  const t = translations[language]

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [honeypot, setHoneypot] = useState("")
  const [formLoadTime] = useState(Date.now())
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (honeypot) {
      console.log('Bot erkannt: Honeypot-Feld wurde ausgefüllt')
      return
    }

    const timeSinceLoad = Date.now() - formLoadTime
    if (timeSinceLoad < 3000) {
      console.log('Bot erkannt: Formular zu schnell abgeschickt')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formState,
          _timestamp: formLoadTime,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setFormState({ name: "", email: "", message: "" })
        alert(t.successMessage)
      } else {
        setSubmitStatus('error')
        alert(`${t.errorMessage}: ${data.error || ""}`)
      }
    } catch (error) {
      console.error('Fehler beim Senden:', error)
      setSubmitStatus('error')
      alert(t.errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-muted p-6 rounded-lg">
          <div className="flex items-start mb-4">
            <MapPin className="h-6 w-6 text-primary mr-3 mt-1" />
            <div>
              <h3 className="text-xl font-bold mb-2">{t.addressTitle}</h3>
              <p className="text-muted-foreground">
                Sandra Gafner, Markus Elmer<br />
                Vignascia 1<br />
                6658 Borgnone
              </p>
            </div>
          </div>
        </div>

        <div className="bg-muted p-6 rounded-lg">
          <div className="flex items-start mb-4">
            <Mail className="h-6 w-6 text-primary mr-3 mt-1" />
            <div>
              <h3 className="text-xl font-bold mb-2">{t.emailTitle}</h3>
              <p className="text-muted-foreground">
                <a href="mailto:sandra@terrafortuna.ch" className="hover:text-primary transition-colors">
                  sandra@terrafortuna.ch
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Kontaktformular - Temporär ausgeblendet */}
      <div className="max-w-2xl mx-auto" style={{ display: 'none' }}>
        <div>
          <h3 className="text-4xl font-bold mb-6">{t.formTitle}</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                {t.nameLabel}
              </label>
              <Input
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                required
                placeholder={t.namePlaceholder}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                {t.emailLabel}
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formState.email}
                onChange={handleChange}
                required
                placeholder={t.emailPlaceholder}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                {t.messageLabel}
              </label>
              <Textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                placeholder={t.messagePlaceholder}
                rows={5}
              />
            </div>

            <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
              <label htmlFor="website">
                {t.honeypotLabel}
              </label>
              <Input
                id="website"
                name="website"
                type="text"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? t.submittingButton : t.submitButton}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
