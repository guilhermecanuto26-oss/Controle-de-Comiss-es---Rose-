import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { fmtBRL, fmtK } from '../utils'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-surface-700 border border-surface-400 rounded-lg p-3 shadow-xl text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-300">{p.name}:</span>
          <span className="text-white font-semibold font-mono">{fmtBRL(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

export default function TemporalChart({ allData, selCRMs, selConvs, months }) {
  const chartData = useMemo(() => {
    return months.map(month => {
      const rows = allData.filter(r =>
        r._month === month &&
        selCRMs.has(r.crm) &&
        selConvs.has(r.convNome)
      )
      const bruto = rows.reduce((s, r) => s + r.bruto, 0)
      const liquido = rows.reduce((s, r) => s + r.liquido, 0)
      return { month, bruto, liquido, atendimentos: rows.length }
    })
  }, [allData, selCRMs, selConvs, months])

  if (months.length < 2) return null

  const prevLiq = chartData[chartData.length - 2]?.liquido || 0
  const currLiq = chartData[chartData.length - 1]?.liquido || 0
  const delta = prevLiq > 0 ? ((currLiq - prevLiq) / prevLiq) * 100 : 0

  return (
    <div className="bg-surface-800 border border-surface-500 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-surface-500">
        <h3 className="text-sm font-medium text-white">Evolução mensal</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Variação último mês:</span>
          <span className={`text-xs font-semibold font-mono ${delta >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {delta >= 0 ? '+' : ''}{delta.toFixed(1)}%
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex gap-4 mb-4 text-xs">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-brand-600" /><span className="text-slate-400">Fat. Bruto</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-emerald-600" /><span className="text-slate-400">Fat. Líquido</span></div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barGap={3} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#2e3a52" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmtK} tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} width={70} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="bruto" name="Fat. Bruto" fill="#2554d4" radius={[3, 3, 0, 0]} />
            <Bar dataKey="liquido" name="Fat. Líquido" fill="#059669" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
