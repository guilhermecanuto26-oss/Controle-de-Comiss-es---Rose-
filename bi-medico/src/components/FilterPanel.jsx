import { useState } from 'react'
import { Search, CheckSquare, Square, ChevronDown, ChevronUp } from 'lucide-react'

function FilterSection({ title, items, selected, onToggle, onSelectAll, onClear, labelFn }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(true)
  const visible = items.filter(it => (labelFn ? labelFn(it) : it).toLowerCase().includes(q.toLowerCase()))
  const allSel = items.every(it => selected.has(typeof it === 'string' ? it : it[0]))
  const selCount = items.filter(it => selected.has(typeof it === 'string' ? it : it[0])).length

  return (
    <div className="border-b border-surface-500 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-surface-700/40 transition"
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-300">{title}</span>
          <span className="text-xs text-slate-500 bg-surface-600 px-1.5 py-0.5 rounded">
            {selCount}/{items.length}
          </span>
        </div>
        {open ? <ChevronUp className="w-3.5 h-3.5 text-slate-500" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-500" />}
      </button>

      {open && (
        <div className="px-4 pb-3">
          <div className="relative mb-2">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500" />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Buscar..."
              className="w-full bg-surface-700 border border-surface-400 rounded-lg pl-7 pr-3 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-brand-500"
            />
          </div>
          <div className="flex gap-2 mb-2">
            <button onClick={onSelectAll} className="text-xs text-brand-400 hover:text-brand-300 transition">Todos</button>
            <span className="text-slate-600">·</span>
            <button onClick={onClear} className="text-xs text-slate-500 hover:text-slate-300 transition">Limpar</button>
          </div>
          <div className="max-h-48 overflow-y-auto space-y-0.5 pr-1">
            {visible.map(it => {
              const key = typeof it === 'string' ? it : it[0]
              const label = labelFn ? labelFn(it) : it
              const checked = selected.has(key)
              return (
                <label
                  key={key}
                  className="flex items-center gap-2 py-1 px-1 rounded hover:bg-surface-600 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(key)}
                    className="w-3.5 h-3.5 shrink-0"
                  />
                  <span className="text-xs text-slate-300 truncate" title={label}>{label}</span>
                </label>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default function FilterPanel({
  allCRMs, allConvs, months,
  selCRMs, selConvs, selMonths,
  toggleCRM, toggleConv, toggleMonth,
  selectAllCRMs, clearCRMs,
  selectAllConvs, clearConvs,
  selectAllMonths, clearMonths,
}) {
  return (
    <aside className="w-64 shrink-0 bg-surface-800 border border-surface-500 rounded-xl overflow-hidden self-start sticky top-4">
      <div className="px-4 py-3 border-b border-surface-500">
        <h2 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Filtros</h2>
      </div>

      {months.length > 0 && (
        <FilterSection
          title="Período"
          items={months}
          selected={selMonths}
          onToggle={toggleMonth}
          onSelectAll={selectAllMonths}
          onClear={clearMonths}
        />
      )}

      <FilterSection
        title="Médico / CRM"
        items={allCRMs}
        selected={selCRMs}
        onToggle={toggleCRM}
        onSelectAll={selectAllCRMs}
        onClear={clearCRMs}
        labelFn={([crm, med]) => crm === '0NA' ? 'Sem solicitação médica' : (med || crm)}
      />

      <FilterSection
        title="Convênio"
        items={allConvs}
        selected={selConvs}
        onToggle={toggleConv}
        onSelectAll={selectAllConvs}
        onClear={clearConvs}
      />
    </aside>
  )
}
