import { fmtBRL, calcComissao } from '../utils'
import { Calculator, TrendingUp } from 'lucide-react'

export default function CommissionPanel({ liquido }) {
  const { impostos, base, comissao } = calcComissao(liquido)

  const steps = [
    { label: 'Faturamento líquido', value: liquido, color: 'text-white', bg: 'bg-surface-600' },
    { label: '(–) Impostos 28%', value: -impostos, color: 'text-red-400', bg: 'bg-red-950/40', sign: true },
    { label: '= Base de cálculo', value: base, color: 'text-slate-300', bg: 'bg-surface-600' },
    { label: 'Comissão 15% sobre base', value: comissao, color: 'text-emerald-400', bg: 'bg-emerald-950/40', highlight: true },
  ]

  return (
    <div className="bg-surface-800 border border-surface-500 rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-surface-500">
        <Calculator className="w-4 h-4 text-brand-400" />
        <h3 className="text-sm font-medium text-white">Cálculo de comissão</h3>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          {steps.map(s => (
            <div key={s.label} className={`${s.bg} ${s.highlight ? 'ring-1 ring-emerald-600/40' : ''} rounded-xl p-3.5`}>
              <p className="text-xs text-slate-400 mb-1 leading-tight">{s.label}</p>
              <p className={`text-base font-semibold font-mono ${s.color}`}>
                {s.sign && s.value < 0 ? '– ' : ''}{fmtBRL(Math.abs(s.value))}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-surface-700 rounded-xl p-4 border border-surface-500">
          <p className="text-xs text-slate-500 mb-1.5 uppercase tracking-wider font-medium">Memória de cálculo</p>
          <p className="text-xs text-slate-400 leading-relaxed font-mono">
            Base = {fmtBRL(liquido)} × (1 − 28%) = {fmtBRL(base)}
            <br />
            Comissão = {fmtBRL(base)} × 15% = <span className="text-emerald-400 font-semibold">{fmtBRL(comissao)}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
