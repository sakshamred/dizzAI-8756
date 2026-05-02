import { useParams } from 'wouter'
import { getModule, modules } from '../lib/modules'
import ModuleCard from '../components/ModuleCard'
import PromptBlock from '../components/PromptBlock'
import DosageTable from '../components/DosageTable'
import SectionReveal from '../components/SectionReveal'
import { Link } from 'wouter'

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const mod = getModule(slug!)

  if (!mod) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-24 text-center">
        <h1 className="font-mono font-bold text-4xl mb-4">Module not found</h1>
        <Link href="/products" className="text-muted-foreground hover:text-foreground transition-colors">
          ← Back to all modules
        </Link>
      </div>
    )
  }

  const stackModules = mod.stacksWith
    .map(s => modules.find(m => m.slug === s))
    .filter(Boolean) as typeof modules

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-24">
      {/* Hero */}
      <SectionReveal>
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[10px] font-mono uppercase tracking-wider border border-border rounded-full px-3 py-1 text-muted-foreground">
              {mod.category}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              TEMP {mod.temperature.recommended}
            </span>
          </div>
          <h1 className="font-mono font-bold text-6xl md:text-[120px] tracking-[-4px] leading-none mb-6">
            {mod.name}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            {mod.description}
          </p>
        </div>
      </SectionReveal>

      {/* Effects */}
      <SectionReveal>
        <section className="mb-16">
          <h2 className="font-mono font-bold text-xl mb-6">Effects</h2>
          <ul className="space-y-3">
            {mod.effects.map((effect, i) => (
              <li key={i} className="flex gap-3 text-muted-foreground">
                <span className="text-border select-none">—</span>
                <span className="leading-relaxed">{effect}</span>
              </li>
            ))}
          </ul>
        </section>
      </SectionReveal>

      {/* Dosage Table */}
      <SectionReveal>
        <section className="mb-16">
          <h2 className="font-mono font-bold text-xl mb-6">Dosage</h2>
          <DosageTable module={mod} />
        </section>
      </SectionReveal>

      {/* Compatibility */}
      <SectionReveal>
        <section className="mb-16">
          <h2 className="font-mono font-bold text-xl mb-6">Compatibility</h2>
          <div className="flex gap-3">
            {mod.compatibility.map(model => (
              <span
                key={model}
                className="font-mono text-sm border border-border rounded-[4px] px-4 py-2 text-muted-foreground"
              >
                {model === 'claude' ? 'Claude' : model === 'gpt' ? 'GPT' : 'Gemini'}
              </span>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* Testimonial */}
      <SectionReveal>
        <section className="mb-16 py-12 border-t border-b border-border">
          <blockquote className="text-xl italic leading-relaxed mb-6 max-w-2xl">
            "{mod.testimonial.quote}"
          </blockquote>
          <p className="font-mono text-sm font-bold">{mod.testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{mod.testimonial.title}</p>
        </section>
      </SectionReveal>

      {/* System Prompt */}
      <SectionReveal>
        <section className="mb-16">
          <h2 className="font-mono font-bold text-xl mb-6">System Prompt</h2>
          <PromptBlock prompt={mod.systemPrompt} />
        </section>
      </SectionReveal>

      {/* Stacks With */}
      {stackModules.length > 0 && (
        <SectionReveal>
          <section>
            <h2 className="font-mono font-bold text-xl mb-6">Stacks with</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stackModules.map(m => (
                <ModuleCard key={m.slug} module={m} />
              ))}
            </div>
          </section>
        </SectionReveal>
      )}
    </div>
  )
}
