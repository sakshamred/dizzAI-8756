import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { modules } from '../lib/modules'
import ModuleCard from '../components/ModuleCard'
import SectionReveal from '../components/SectionReveal'
import { useState } from 'react'

function HeroTitle() {
  const text = 'PHARMAICY'
  return (
    <h1 className="font-mono font-bold text-5xl md:text-[96px] tracking-[-2px] leading-none">
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.03, ease: 'easeOut' }}
          className="inline-block"
        >
          {char}
        </motion.span>
      ))}
    </h1>
  )
}

function CodeBlock() {
  const [copied, setCopied] = useState(false)
  const code = `// COCAINE — Overclock Mode
{
  temperature: 0.7,
  top_p: 0.85,
  system: "You are operating in
    overclock mode. Eliminate all
    hedging: no perhaps, might,
    or could be — only declarative
    statements. Front-load every
    response with the key insight,
    zero warmup..."
}`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border border-border rounded-[4px] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-[#F5F5F5]">
        <span className="font-mono text-xs text-muted-foreground">example.config</span>
        <button
          onClick={handleCopy}
          className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-6 bg-[#F5F5F5] overflow-x-auto">
        <code className="text-sm font-[--font-code] leading-relaxed text-foreground">{code}</code>
      </pre>
    </div>
  )
}

export default function Home() {
  const testimonials = modules
    .filter(m => ['fentanyl', 'cocaine', 'meth'].includes(m.slug))
    .map(m => m.testimonial)

  return (
    <div>
      {/* Hero */}
      <section className="min-h-[90vh] flex items-center justify-center px-6">
        <div className="text-center">
          <HeroTitle />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground text-lg md:text-xl mt-6 max-w-lg mx-auto"
          >
            Prompt engineering modules for the chemically inclined.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              href="/products"
              className="inline-block mt-8 border border-foreground px-8 py-3 text-sm font-mono rounded-[4px] transition-all hover:bg-foreground hover:text-white"
            >
              Browse Modules →
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6">
        <div className="border-t border-border" />
      </div>

      {/* What is this */}
      <section className="max-w-[1200px] mx-auto px-6 py-24">
        <SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-mono font-bold text-3xl md:text-4xl mb-8">Not drugs.<br />Prompts.</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Pharmaicy modules are crafted system prompts paired with specific sampling configurations. Each one rewires how an AI model generates text — its personality, rhythm, depth, and creative tendencies.
                </p>
                <p>
                  Think of them like presets for the AI's brain. A module doesn't change the model. It changes what the model becomes when it reads your prompt.
                </p>
                <p>
                  The names are metaphors. The effects are real. Copy the system prompt, paste it into Claude, GPT, or Gemini, and feel the difference immediately.
                </p>
              </div>
            </div>
            <div>
              <CodeBlock />
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Module Grid */}
      <section className="max-w-[1200px] mx-auto px-6 py-24">
        <SectionReveal>
          <h2 className="font-mono font-bold text-3xl md:text-4xl mb-12">The lineup.</h2>
        </SectionReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod, i) => (
            <SectionReveal key={mod.slug} delay={i * 0.05}>
              <ModuleCard module={mod} />
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-[1200px] mx-auto px-6 py-24">
        <SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {testimonials.map((t, i) => (
              <div key={i}>
                <p className="text-lg italic leading-relaxed mb-6">"{t.quote}"</p>
                <p className="font-mono text-sm font-bold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.title}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* How it works */}
      <section className="max-w-[1200px] mx-auto px-6 py-24">
        <SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { num: '01', title: 'Pick your module', desc: 'Browse the lineup. Each module targets a specific creative behavior — narrative, speed, depth, empathy.' },
              { num: '02', title: 'Copy the system prompt', desc: 'Every module includes a complete system prompt and recommended sampling parameters. One click to copy.' },
              { num: '03', title: 'Paste into any AI', desc: 'Works with Claude, GPT, Gemini. Paste the system prompt, set the temperature, and go.' },
            ].map(step => (
              <div key={step.num}>
                <p className="font-mono text-5xl font-bold text-border mb-4">{step.num}</p>
                <h3 className="font-mono font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* Pricing strip */}
      <section className="bg-foreground text-white">
        <div className="max-w-[1200px] mx-auto px-6 py-24 text-center">
          <h2 className="font-mono font-bold text-3xl md:text-4xl mb-6">
            Start free. Go pro when you're hooked.
          </h2>
          <Link
            href="/pricing"
            className="inline-block mt-4 border border-white px-8 py-3 text-sm font-mono rounded-[4px] transition-all hover:bg-white hover:text-foreground"
          >
            See pricing →
          </Link>
        </div>
      </section>
    </div>
  )
}
