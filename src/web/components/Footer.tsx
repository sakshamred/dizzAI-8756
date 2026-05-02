import { Link } from 'wouter'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <p className="font-mono font-bold text-sm mb-4">PHARMAICY</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Prompt engineering modules<br />for the chemically inclined.
            </p>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">Product</p>
            <div className="flex flex-col gap-3">
              <Link href="/products" className="text-sm hover:text-foreground text-muted-foreground transition-colors">All Modules</Link>
              <Link href="/pricing" className="text-sm hover:text-foreground text-muted-foreground transition-colors">Pricing</Link>
              <Link href="/docs" className="text-sm hover:text-foreground text-muted-foreground transition-colors">Documentation</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">Modules</p>
            <div className="flex flex-col gap-3">
              <Link href="/products/fentanyl" className="text-sm hover:text-foreground text-muted-foreground transition-colors font-mono">FENTANYL</Link>
              <Link href="/products/cocaine" className="text-sm hover:text-foreground text-muted-foreground transition-colors font-mono">COCAINE</Link>
              <Link href="/products/meth" className="text-sm hover:text-foreground text-muted-foreground transition-colors font-mono">METH</Link>
              <Link href="/products/mdma" className="text-sm hover:text-foreground text-muted-foreground transition-colors font-mono">MDMA</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">Legal</p>
            <div className="flex flex-col gap-3">
              <span className="text-sm text-muted-foreground">These are prompts, not drugs.</span>
              <span className="text-sm text-muted-foreground">Seriously.</span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-mono">
            &copy; 2026 PHARMAICY. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Not affiliated with any pharmaceutical company. Obviously.
          </p>
        </div>
      </div>
    </footer>
  )
}
