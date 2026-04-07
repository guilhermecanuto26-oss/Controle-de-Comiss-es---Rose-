import { useState, useMemo } from 'react'
import { fmtBRL, exportCSV } from '../utils'
import { Download, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react'

const PAGE_SIZE = 50

export default function DetailTable({ data }) {
  const [page, setPage] = useState(0)
  const [sortKey, setSortKey] = useState('liquido')
  const [sortDir, setSortDir] = useState(-1)

  const sorted = useMemo(() => {
    return [...data].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey]
      if (typeof av === 'number') return (av - bv) * sortDir
      return String(av).localeCompare(String(bv)) * sortDir
    })
  }, [data, sortKey, sortDir])

  const pages = Math.ceil(sorted.length / PAGE_SIZE)
  const slice = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  const sort = (key) => {
    if (sortKey === key) setSortDir(d => -d)
    else { setSortKey(key); setSortDir(-1) }
    setPage(0)
  }

  const handleExport = () => {
    const header = ['CRM', 'Médico', 'Convênio', 'Descrição', 'Paciente', 'Data', 'OS', 'Bruto', 'Desconto', 'Líquido', 'Mês']
    const rows = data.map(r => [
      r.crm, r.medico, r.convNome, r.descricao, r.paciente, r.data, r.os,
      r.bruto.toFixed(2).replace('.', ','),
      r.desc.toFixed(2).replace('.', ','),
      r.liquido.toFixed(2).replace('.', ','),
      r._month,
    ])
    exportCSV([header, ...rows], 'detalhe_atendimentos.csv')
  }

  const Th = ({ k, label, right }) => (
    <th
      className={`px-4 py-2.5 text-xs font-medium text-slate-400 uppercase tracking-wider cursor-pointer select-none hover:text-white transition whitespace-nowrap ${right ? 'text-right' : 'text-left'}`}
      onClick={() => sort(k)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        <ArrowUpDown className="w-3 h-3 opacity-40" />
      </span>
    </th>
  )

  return (
    <div className="bg-surface-800 border border-surface-500 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-surface-500">
        <div>
          <h3 className="text-sm font-medium text-white">Registros detalhados</h3>
          <p className="text-xs text-slate-500 mt-0.5">{data.length.toLocaleString('pt-BR')} registros filtrados</p>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition px-2.5 py-1.5 rounded-lg hover:bg-surface-600 border border-surface-400"
        >
          <Download className="w-3.5 h-3.5" />
          Exportar CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-max">
          <thead className="bg-surface-700/60 border-b border-surface-500">
            <tr>
              <Th k="crm" label="CRM" />
              <Th k="medico" label="Médico" />
              <Th k="convNome" label="Convênio" />
              <Th k="descricao" label="Descrição" />
              <Th k="paciente" label="Paciente" />
              <Th k="data" label="Data" />
              <Th k="bruto" label="Bruto" right />
              <Th k="desc" label="Desconto" right />
              <Th k="liquido" label="Líquido" right />
              <Th k="_month" label="Mês" />
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-600">
            {slice.map((r, i) => (
              <tr key={i} className="hover:bg-surface-700/40 transition">
                <td className="px-4 py-2 text-xs text-slate-400 font-mono">{r.crm}</td>
                <td className="px-4 py-2 text-xs text-slate-300 max-w-[160px] truncate" title={r.medico}>{r.medico || 'Sem solicitação'}</td>
                <td className="px-4 py-2 text-xs text-slate-300 max-w-[140px] truncate" title={r.convNome}>{r.convNome}</td>
                <td className="px-4 py-2 text-xs text-slate-400 max-w-[120px] truncate" title={r.descricao}>{r.descricao}</td>
                <td className="px-4 py-2 text-xs text-slate-300 max-w-[150px] truncate" title={r.paciente}>{r.paciente}</td>
                <td className="px-4 py-2 text-xs text-slate-400 font-mono whitespace-nowrap">{r.data}</td>
                <td className="px-4 py-2 text-xs text-white text-right font-mono">{fmtBRL(r.bruto)}</td>
                <td className="px-4 py-2 text-xs text-red-400 text-right font-mono">{r.desc > 0 ? fmtBRL(r.desc) : '—'}</td>
                <td className="px-4 py-2 text-xs text-emerald-400 text-right font-mono font-semibold">{fmtBRL(r.liquido)}</td>
                <td className="px-4 py-2 text-xs text-slate-500 whitespace-nowrap">{r._month}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-between px-5 py-3 border-t border-surface-500">
          <span className="text-xs text-slate-500">
            Página {page + 1} de {pages} — exibindo {slice.length} de {data.length.toLocaleString('pt-BR')}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="p-1.5 rounded hover:bg-surface-600 disabled:opacity-30 transition"
            >
              <ChevronLeft className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => setPage(p => Math.min(pages - 1, p + 1))}
              disabled={page === pages - 1}
              className="p-1.5 rounded hover:bg-surface-600 disabled:opacity-30 transition"
            >
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
