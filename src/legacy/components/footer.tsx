'use client'

import Image from "next/image"
import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    logoAlt: "Terra Fortuna Logo",
    description: "Von unserem Abenteuer im wilden, gebirgigen Centovalli einen Garten Eden anzulegen",
    copyright: "Alle Rechte vorbehalten."
  },
  it: {
    logoAlt: "Logo Terra Fortuna",
    description: "Della nostra avventura nella selvaggia e montuosa Centovalli per creare un giardino dell'Eden",
    copyright: "Tutti i diritti riservati."
  }
}

export function Footer() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex justify-center">
          {/* Center: Logo + Title + Social Icons */}
          <div className="flex flex-col items-center text-center">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <LoadingImage src="/images/logo.png" alt={t.logoAlt} width={40} height={40} className="h-10 w-auto" containerClassName="h-10 w-10" />
              <h3 className="text-3xl font-amatic font-bold mt-0">Terra Fortuna</h3>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md">
              {t.description}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-center text-muted-foreground">
            &copy; {new Date().getFullYear()} Terra Fortuna. {t.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
