import SectionReveal from '../components/SectionReveal'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const tiers = [
  {
    name: 'FREE',
    price: '$0',
    period: '/mo',
    features: [
      '1 module of choice',
      'Community access',
      'Basic documentation',
    ],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'PRO',
    price: '$12',
    period: '/mo',
    features: [
      'All 7 modules',
      'Module updates',
      'Priority support',
      'Stacking guide',
    ],
    cta: 'Go Pro',
    featured: true,
  },
  {
    name: 'LAB',
    price: '$49',
    period: '/mo',
    features: [
      'Everything in Pro',
      'Custom module builder',
      'API access',
      'Slack community',
    ],
    cta: 'Enter the Lab',
    featured: false,
  },
]

const faqs = [
  {
    q: 'What models do these work with?',
    a: 'All modules are tested and optimized for Claude, GPT, and Gemini. Some modules work with all three, others with a subset. Compatibility is listed on each module page.',
  },
  {
    q: 'Are these actual drugs?',
    a: 'No. These are system prompts and sampling configurations for AI models. The names are metaphorical branding — like how Monster Energy uses extreme names for drinks. We sell prompts, not substances.',
  },
  {
    q: 'Can I stack modules?',
    a: 'Yes. Each module lists compatible stacking partners. Stacking means combining system prompt elements from multiple modules. The Pro plan includes a stacking guide with tested combinations.',
  },
  {
    q: 'What\'s the refund policy?',
    a: 'Full refund within 7 days, no questions asked. After that, you can cancel anytime and keep access until the end of your billing period.',
  },
  {
    q: 'How do I use a module?',
    a: 'Copy the system prompt from the module page. Paste it into your AI model\'s system prompt field. Set the recommended temperature and sampling parameters. Start prompting. That\'s it.',
  },
]

export default function Pricing() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-24">
      <SectionReveal>
        <h1 className="font-mono font-bold text-4xl md:text-6xl tracking-tight mb-4">Pricing</h1>
        <p className="text-muted-foreground text-lg mb-16 max-w-xl">
          Start free. Scale when the output speaks for itself.
        </p>
      </SectionReveal>

      {/* Tiers */}
      <SectionReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24">
          {tiers.map(tier => (
            <div
              key={tier.name}
              className={`border p-8 rounded-[4px] flex flex-col ${
                tier.featured
                  ? 'border-foreground border-2'
                  : 'border-border'
              }`}
            >
              <div className="mb-8">
                <h3 className="font-mono font-bold text-sm mb-4">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-mono font-bold text-4xl">{tier.price}</span>
                  <span className="text-muted-foreground text-sm">{tier.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map(f => (
                  <li key={f} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="text-foreground">—</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 text-sm font-mono rounded-[4px] transition-all cursor-pointer ${
                  tier.featured
                    ? 'bg-foreground text-white hover:bg-foreground/90'
                    : 'border border-foreground hover:bg-foreground hover:text-white'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* FAQ */}
      <SectionReveal>
        <h2 className="font-mono font-bold text-2xl mb-8">FAQ</h2>
        <Accordion type="single" collapsible className="max-w-2xl">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="text-left font-mono text-sm hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SectionReveal>
    </div>
  )
}
