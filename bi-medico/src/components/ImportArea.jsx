import { useRef, useState } from 'react'
import { Upload, FileText, Trash2, CheckCircle } from 'lucide-react'

export default function ImportArea({ months, importFile, removeMonth }) {
  const ref = useRef()
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [drag, setDrag] = useState(false)

  const handle = async (file) => {
    if (!file || !file.name.toLowerCase().endsWith('.csv')) {
      setToast({ type: 'error', msg: 'Selecione um arquivo .csv' })
      setTimeout(() => setToast(null), 3000)
      return
    }
    setLoading(true)
    try {
      const { month, count } = await importFile(file)
      setToast({ type: 'ok', msg: `${month} importado — ${count.toLocaleString('pt-BR')} registros` })
    } catch (e) {
      setToast({ type: 'error', msg: 'Erro ao ler o arquivo. Verifique o formato.' })
    }
    setLoading(false)
    setTimeout(() => setToast(null), 4000)
  }

  return (
    <div className="bg-surface-800 border border-surface-500 rounded-xl overflow-hidden">
      <div className="px-5 py-3.5 border-b border-surface-500">
        <h3 className="text-sm font-medium text-white">Importar planilha mensal</h3>
        <p className="text-xs text-slate-500 mt-0.5">Formato CSV com separador ponto e vírgula — mesmo layout todo mês</p>
      </div>

      <div className="p-5 space-y-4">
        {/* Drop zone */}
        <div
          onDragOver={e => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files[0]) }}
          onClick={() => ref.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${drag ? 'border-brand-500 bg-brand-900/20' : 'border-surface-400 hover:border-surface-300 hover:bg-surface-700/40'}`}
        >
          <input ref={ref} type="file" accept=".csv" className="hidden" onChange={e => handle(e.target.files[0])} />
          {loading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-brand-400/30 border-t-brand-400 rounded-full animate-spin" />
              <p className="text-xs text-slate-400">Processando...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload className="w-6 h-6 text-slate-500" />
              <p className="text-sm text-slate-300 font-medium">Arraste o CSV ou clique para selecionar</p>
              <p className="text-xs text-slate-600">Reimportar um mês já existente irá substituir os dados</p>
            </div>
          )}
        </div>

        {/* Toast */}
        {toast && (
          <div className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium ${toast.type === 'ok' ? 'bg-emerald-950/60 border border-emerald-700/50 text-emerald-300' : 'bg-red-950/60 border border-red-700/50 text-red-300'}`}>
            {toast.type === 'ok' ? <CheckCircle className="w-3.5 h-3.5" /> : null}
            {toast.msg}
          </div>
        )}

        {/* Months loaded */}
        {months.length > 0 && (
          <div>
            <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider font-medium">Meses carregados</p>
            <div className="flex flex-wrap gap-2">
              {months.map(m => (
                <div key={m} className="flex items-center gap-1.5 bg-surface-600 border border-surface-400 rounded-lg px-3 py-1.5">
                  <FileText className="w-3 h-3 text-brand-400" />
                  <span className="text-xs text-slate-300 font-medium">{m}</span>
                  <button onClick={() => removeMonth(m)} className="text-slate-500 hover:text-red-400 transition ml-0.5">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
