export type ModuleCategory = 'narrative' | 'creative' | 'code' | 'experimental' | 'empathic'

export interface Module {
  slug: string
  name: string
  category: ModuleCategory
  tagline: string
  description: string
  effects: string[]
  temperature: { min: number; max: number; recommended: number }
  topP: number
  topK: number
  compatibility: ('claude' | 'gpt' | 'gemini')[]
  systemPrompt: string
  stacksWith: string[]
  testimonial: { quote: string; name: string; title: string }
}
