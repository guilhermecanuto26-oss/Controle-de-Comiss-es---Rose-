import { fmtBRL, exportCSV } from '../utils'
import { Download } from 'lucide-react'

export default function RankingTable({ title, data, nameKey, color = '#3a6fec', onExport }) {
  const max = data[0]?.[1] || 1

  return (
    <div className="bg-surface-800 border border-surface-500 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-surface-500">
        <h3 className="text-sm font-medium text-white">{title}</h3>
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition px-2.5 py-1 rounded-lg hover:bg-surface-600"
        >
          <Download className="w-3.5 h-3.5" />
          Exportar
        </button>
      </div>
      <div className="divide-y divide-surface-600">
        {data.length === 0 && (
          <div className="px-5 py-8 text-center text-slate-500 text-sm">Sem dados para exibir</div>
        )}
        {data.map(([name, value, bruto], i) => (
          <div key={name} className="flex items-center gap-3 px-5 py-2.5 hover:bg-surface-700/50 transition">
            <span className="text-xs font-mono text-slate-500 w-5 shrink-0">{i + 1}</span>
            <span
              className="text-xs text-white truncate flex-1"
              title={name}
            >
              {name}
            </span>
            <div className="w-20 h-1.5 bg-surface-600 rounded-full overflow-hidden shrink-0">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${(value / max) * 100}%`, background: color }}
              />
            </div>
            <span className="text-xs font-medium text-white text-right w-28 shrink-0 font-mono">
              {fmtBRL(value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
