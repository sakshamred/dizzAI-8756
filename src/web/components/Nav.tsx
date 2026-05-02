import { useState } from 'react'
import { Link, useLocation } from 'wouter'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [location] = useLocation()

  const links = [
    { href: '/products', label: 'Products' },
    { href: '/docs', label: 'Docs' },
    { href: '/pricing', label: 'Pricing' },
  ]

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-mono font-bold text-lg tracking-tight">
            PHARMAICY
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors hover:text-foreground ${
                  location === link.href ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/pricing"
              className="text-sm border border-foreground px-5 py-2 rounded-[4px] transition-all hover:bg-foreground hover:text-white cursor-pointer"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-sm font-mono cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 md:hidden">
          <button
            className="absolute top-4 right-6 text-sm font-mono cursor-pointer"
            onClick={() => setMenuOpen(false)}
          >
            Close
          </button>
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-2xl"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/pricing"
            className="font-mono text-lg border border-foreground px-8 py-3 rounded-[4px] transition-all hover:bg-foreground hover:text-white"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </>
  )
}
