import { useState } from 'react'

interface PromptBlockProps {
  prompt: string
  label?: string
}

export default function PromptBlock({ prompt, label = 'System Prompt' }: PromptBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border border-border rounded-[4px] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-3 bg-[#F5F5F5] border-b border-border">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <button
          onClick={handleCopy}
          className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-6 overflow-x-auto overflow-y-auto max-h-[400px] bg-[#F5F5F5]">
        <code className="text-sm font-[--font-code] leading-relaxed whitespace-pre-wrap text-foreground">
          {prompt}
        </code>
      </pre>
    </div>
  )
}
