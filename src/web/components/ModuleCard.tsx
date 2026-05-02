import { Link } from 'wouter'
import type { Module } from '../lib/types'

interface ModuleCardProps {
  module: Module
  showFullDescription?: boolean
}

export default function ModuleCard({ module, showFullDescription }: ModuleCardProps) {
  return (
    <Link
      href={`/products/${module.slug}`}
      className="block border border-border hover:border-foreground transition-colors duration-200 p-5 rounded-[4px] cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-mono font-bold text-base">{module.name}</h3>
        <span className="text-[10px] font-mono uppercase tracking-wider border border-border rounded-full px-2.5 py-0.5 text-muted-foreground">
          {module.category}
        </span>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        {module.tagline}
      </p>

      {showFullDescription && (
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {module.description}
        </p>
      )}

      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground">
          TEMP {module.temperature.min}–{module.temperature.max}
        </span>
        <div className="flex gap-1.5">
          {module.compatibility.map(model => (
            <span
              key={model}
              className="text-[10px] font-mono uppercase border border-border rounded-full px-2 py-0.5 text-muted-foreground"
            >
              {model === 'claude' ? 'Claude' : model === 'gpt' ? 'GPT' : 'Gemini'}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border">
        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
          View Module →
        </span>
      </div>
    </Link>
  )
}
