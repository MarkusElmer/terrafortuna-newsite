import type React from "react"
import type { Metadata } from "next"
import { ABeeZee, Amatic_SC } from 'next/font/google'
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LanguageProvider } from "@/contexts/LanguageContext"

const abeezee = ABeeZee({
  subsets: ["latin"],
  variable: "--font-abeezee",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
})

const amatic = Amatic_SC({
  subsets: ["latin"],
  variable: "--font-amatic",
  weight: ["400", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Terra Fortuna | Permakultur im Centovalli",
  description:
    "Entdecken Sie Terra Fortuna, einen nachhaltigen Permakultur-Hof in der wunderschönen Region Tessin, Schweiz.",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de">
      <body className={`${abeezee.variable} ${amatic.variable} font-abeezee`}>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
