export default function KpiCard({ label, value, sub, accent, icon: Icon }) {
  return (
    <div className={`bg-surface-800 border rounded-xl p-4 ${accent ? 'border-brand-600/50' : 'border-surface-500'}`}>
      <div className="flex items-start justify-between mb-2">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</p>
        {Icon && (
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${accent ? 'bg-brand-600/20' : 'bg-surface-600'}`}>
            <Icon className={`w-3.5 h-3.5 ${accent ? 'text-brand-400' : 'text-slate-400'}`} />
          </div>
        )}
      </div>
      <p className={`text-xl font-semibold tracking-tight ${accent ? 'text-brand-300' : 'text-white'}`}>{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-0.5">{sub}</p>}
    </div>
  )
}
