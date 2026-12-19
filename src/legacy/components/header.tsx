import Link from "next/link"
import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { LanguageToggle } from "@/components/LanguageToggle"
import { Img } from "@/components/img"
import { useLanguage } from "@/contexts/LanguageContext"

const navItemsTranslations = {
  de: [
    { name: "Startseite", href: "/" },
    { name: "Über uns", href: "/about" },
    { name: "Permakultur", href: "/permaculture" },
    { name: "Produkte", href: "/products" },
    { name: "TatSachen", href: "/tatsachen" },
    { name: "Träume", href: "/dreams" },
    { name: "Momente", href: "/momente" },
    { name: "Kontakt", href: "/contact" },
  ],
  it: [
    { name: "Home", href: "/" },
    { name: "Chi siamo", href: "/about" },
    { name: "Permacultura", href: "/permaculture" },
    { name: "Prodotti", href: "/products" },
    { name: "Fatti", href: "/tatsachen" },
    { name: "Sogni", href: "/dreams" },
    { name: "Momenti", href: "/momente" },
    { name: "Contatto", href: "/contact" },
  ]
}

const translations = {
  de: { menuOpen: "Menü öffnen" },
  it: { menuOpen: "Apri menu" },
}

export function Header() {
  const pathname = usePathname()
  const { language } = useLanguage()
  const navItems = navItemsTranslations[language]
  const t = translations[language]
  const isActive = (href: string) => pathname === href || (pathname.startsWith(href) && href !== "/")

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span className="relative block h-12 w-12">
                <Img src="/images/logo.png" alt="Terra Fortuna Logo" width={48} height={48} priority sizes="48px" className="h-12 w-auto logo-spin" />
              </span>
              <span className="ml-3 text-3xl font-amatic font-bold">Terra Fortuna</span>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-8">
            <nav className="flex space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${isActive(item.href) ? "text-primary" : "text-foreground/80"}`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <LanguageToggle />
          </div>

          <div className="flex md:hidden">
            <button
              type="button"
              data-menu-toggle=""
              aria-expanded="false"
              aria-controls="mobile-menu"
              className="inline-flex items-center justify-center size-9 rounded-md hover:bg-accent hover:text-accent-foreground"
            >
              <span className="sr-only">{t.menuOpen}</span>
              <Menu className="h-6 w-6" data-icon-open="" />
              <X className="h-6 w-6 hidden" data-icon-close="" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" className="md:hidden" hidden>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(item.href) ? "text-primary" : "text-foreground/80 hover:text-primary"}`}
            >
              {item.name}
            </Link>
          ))}
          <div className="px-3 py-2">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
