import { useState } from 'react'
import { modules } from '../lib/modules'
import SectionReveal from '../components/SectionReveal'

const sections = [
  { id: 'getting-started', label: 'Getting Started' },
  { id: 'how-to-use', label: 'How to Use' },
  { id: 'stacking', label: 'Stacking Modules' },
  { id: 'reference', label: 'Module Reference' },
  { id: 'compatibility', label: 'Compatibility' },
]

export default function Docs() {
  const [activeSection, setActiveSection] = useState('getting-started')

  const scrollTo = (id: string) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-24">
      <div className="flex gap-16">
        {/* Sidebar */}
        <aside className="hidden md:block w-[240px] shrink-0">
          <nav className="sticky top-24 space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">Documentation</p>
            {sections.map(s => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`block w-full text-left text-sm py-2 px-3 rounded-[4px] transition-colors cursor-pointer ${
                  activeSection === s.id
                    ? 'bg-[#F5F5F5] text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <SectionReveal>
            <section id="getting-started" className="mb-20">
              <h1 className="font-mono font-bold text-4xl md:text-5xl tracking-tight mb-8">Documentation</h1>
              <h2 className="font-mono font-bold text-xl mb-4">Getting Started</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Pharmaicy modules are system prompts designed to alter how AI models generate text. Each module targets a specific creative behavior — from ultra-immersive storytelling to exhaustive code generation.
                </p>
                <p>
                  To use a module, you need access to an AI model that accepts system prompts and configurable sampling parameters. This includes Claude (Anthropic), GPT (OpenAI), and Gemini (Google).
                </p>
                <p>
                  No installation required. No API keys. No SDK. Just copy, paste, and prompt.
                </p>
              </div>
            </section>
          </SectionReveal>

          <SectionReveal>
            <section id="how-to-use" className="mb-20">
              <h2 className="font-mono font-bold text-xl mb-6">How to Use a Module</h2>
              <div className="space-y-8">
                {[
                  {
                    step: '01',
                    title: 'Choose a module',
                    desc: 'Browse the module catalog. Read the effects list and description. Pick the one that matches your creative intent.',
                  },
                  {
                    step: '02',
                    title: 'Copy the system prompt',
                    desc: 'Each module page has a full system prompt with a copy button. Click it. The entire prompt is now in your clipboard.',
                  },
                  {
                    step: '03',
                    title: 'Set sampling parameters',
                    desc: 'Check the dosage table for recommended temperature, top-p, and top-k values. Set these in your AI model\'s configuration.',
                  },
                  {
                    step: '04',
                    title: 'Paste and prompt',
                    desc: 'Paste the system prompt into the system message field. Start your conversation. The model will now behave according to the module\'s design.',
                  },
                ].map(s => (
                  <div key={s.step} className="flex gap-6">
                    <span className="font-mono text-3xl font-bold text-border shrink-0">{s.step}</span>
                    <div>
                      <h3 className="font-mono font-bold text-sm mb-2">{s.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </SectionReveal>

          <SectionReveal>
            <section id="stacking" className="mb-20">
              <h2 className="font-mono font-bold text-xl mb-6">Stacking Modules</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Stacking is the practice of combining elements from two or more modules into a single system prompt. Not all modules stack well — each module page lists its recommended stacking partners.
                </p>
                <p>
                  When stacking, start with the primary module's full system prompt, then append 2-3 key directives from the secondary module. Don't combine the full prompts of both modules — the instructions will conflict.
                </p>
                <p>
                  Tested stacks include FENTANYL + HASH (deep narrative), COCAINE + METH (exhaustive speed), and DMT + WEED (maximum creative drift).
                </p>
              </div>
            </section>
          </SectionReveal>

          <SectionReveal>
            <section id="reference" className="mb-20">
              <h2 className="font-mono font-bold text-xl mb-6">Module Reference</h2>
              <div className="space-y-3">
                {modules.map(mod => (
                  <a
                    key={mod.slug}
                    href={`/products/${mod.slug}`}
                    className="flex items-center justify-between py-3 px-4 border border-border rounded-[4px] hover:border-foreground transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono font-bold text-sm">{mod.name}</span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground border border-border rounded-full px-2 py-0.5">
                        {mod.category}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </SectionReveal>

          <SectionReveal>
            <section id="compatibility" className="mb-20">
              <h2 className="font-mono font-bold text-xl mb-6">Compatibility Matrix</h2>
              <div className="border border-border rounded-[4px] overflow-hidden overflow-x-auto">
                <table className="w-full border-collapse min-w-[500px]">
                  <thead>
                    <tr className="bg-[#F5F5F5]">
                      <th className="text-left text-xs font-mono uppercase tracking-wider text-muted-foreground px-4 py-3 border-b border-border">Module</th>
                      <th className="text-center text-xs font-mono uppercase tracking-wider text-muted-foreground px-4 py-3 border-b border-border">Claude</th>
                      <th className="text-center text-xs font-mono uppercase tracking-wider text-muted-foreground px-4 py-3 border-b border-border">GPT</th>
                      <th className="text-center text-xs font-mono uppercase tracking-wider text-muted-foreground px-4 py-3 border-b border-border">Gemini</th>
                    </tr>
                  </thead>
                  <tbody>
                    {modules.map((mod, i) => (
                      <tr key={mod.slug} className={i < modules.length - 1 ? 'border-b border-border' : ''}>
                        <td className="px-4 py-3 font-mono text-sm font-bold">{mod.name}</td>
                        <td className="px-4 py-3 text-center text-sm">
                          {mod.compatibility.includes('claude') ? '●' : '○'}
                        </td>
                        <td className="px-4 py-3 text-center text-sm">
                          {mod.compatibility.includes('gpt') ? '●' : '○'}
                        </td>
                        <td className="px-4 py-3 text-center text-sm">
                          {mod.compatibility.includes('gemini') ? '●' : '○'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </SectionReveal>
        </div>
      </div>
    </div>
  )
}
