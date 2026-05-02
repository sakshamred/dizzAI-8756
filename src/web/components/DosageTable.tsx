import type { Module } from '../lib/types'

interface DosageTableProps {
  module: Module
}

export default function DosageTable({ module }: DosageTableProps) {
  return (
    <div className="border border-border rounded-[4px] overflow-hidden">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-[#F5F5F5]">
            <th className="text-left text-xs font-mono uppercase tracking-wider text-muted-foreground px-4 py-3 border-b border-border">
              Parameter
            </th>
            <th className="text-left text-xs font-mono uppercase tracking-wider text-muted-foreground px-4 py-3 border-b border-border">
              Value
            </th>
            <th className="text-left text-xs font-mono uppercase tracking-wider text-muted-foreground px-4 py-3 border-b border-border">
              Notes
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border">
            <td className="px-4 py-3 font-mono text-sm">Temperature</td>
            <td className="px-4 py-3 font-mono text-sm font-bold">{module.temperature.recommended}</td>
            <td className="px-4 py-3 text-sm text-muted-foreground">
              Range: {module.temperature.min}–{module.temperature.max}
            </td>
          </tr>
          <tr className="border-b border-border">
            <td className="px-4 py-3 font-mono text-sm">Top-p</td>
            <td className="px-4 py-3 font-mono text-sm font-bold">{module.topP}</td>
            <td className="px-4 py-3 text-sm text-muted-foreground">Nucleus sampling</td>
          </tr>
          <tr>
            <td className="px-4 py-3 font-mono text-sm">Top-k</td>
            <td className="px-4 py-3 font-mono text-sm font-bold">{module.topK}</td>
            <td className="px-4 py-3 text-sm text-muted-foreground">Token selection pool</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
