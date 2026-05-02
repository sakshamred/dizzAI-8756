import { modules } from '../lib/modules'
import ModuleCard from '../components/ModuleCard'
import SectionReveal from '../components/SectionReveal'

export default function Products() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-24">
      <SectionReveal>
        <h1 className="font-mono font-bold text-4xl md:text-6xl tracking-tight mb-4">All Modules</h1>
        <p className="text-muted-foreground text-lg mb-16 max-w-xl">
          7 crafted system prompts. Each one changes how your AI thinks, writes, and creates.
        </p>
      </SectionReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((mod, i) => (
          <SectionReveal key={mod.slug} delay={i * 0.05}>
            <ModuleCard module={mod} showFullDescription />
          </SectionReveal>
        ))}
      </div>
    </div>
  )
}
