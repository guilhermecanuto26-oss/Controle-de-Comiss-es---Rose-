import { useState, useMemo } from 'react'
import { BarChart3, LogOut, Upload, LayoutDashboard, Settings, Users, TrendingUp, DollarSign, Activity, FileText } from 'lucide-react'
import Login from './components/Login'
import FilterPanel from './components/FilterPanel'
import KpiCard from './components/KpiCard'
import RankingTable from './components/RankingTable'
import CommissionPanel from './components/CommissionPanel'
import TemporalChart from './components/TemporalChart'
import ImportArea from './components/ImportArea'
import DetailTable from './components/DetailTable'
import { useStore } from './hooks/useStore'
import { useFilters } from './hooks/useFilters'
import { fmtBRL, calcComissao, exportCSV } from './utils'

export default function App() {
  const [role, setRole] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const { allData, months, allCRMs, allConvs, importFile, removeMonth, clearAll } = useStore()
  const filters = useFilters(allData, allCRMs, allConvs, months)
  const { filtered } = filters

  const stats = useMemo(() => {
    const bruto = filtered.reduce((s, r) => s + r.bruto, 0)
    const liquido = filtered.reduce((s, r) => s + r.liquido, 0)
    const desc = filtered.reduce((s, r) => s + r.desc, 0)
    const medicos = new Set(filtered.map(r => r.crm)).size
    const convenios = new Set(filtered.map(r => r.convNome)).size
    return { bruto, liquido, desc, medicos, convenios, count: filtered.length }
  }, [filtered])

  const rankMedicos = useMemo(() => {
    const map = {}
    filtered.forEach(r => {
      const k = r.crm === '0NA' ? 'Sem solicitação médica' : (r.medico || r.crm)
      if (!map[k]) map[k] = { liq: 0, bruto: 0 }
      map[k].liq += r.liquido
      map[k].bruto += r.bruto
    })
    return Object.entries(map).map(([n, v]) => [n, v.liq, v.bruto]).sort((a, b) => b[1] - a[1]).slice(0, 20)
  }, [filtered])

  const rankConvs = useMemo(() => {
    const map = {}
    filtered.forEach(r => {
      const k = r.convNome || 'Sem convênio'
      if (!map[k]) map[k] = { liq: 0, bruto: 0 }
      map[k].liq += r.liquido
      map[k].bruto += r.bruto
    })
    return Object.entries(map).map(([n, v]) => [n, v.liq, v.bruto]).sort((a, b) => b[1] - a[1]).slice(0, 20)
  }, [filtered])

  const handleExportMedicos = () => {
    const h = ['Médico', 'Fat. Líquido', 'Fat. Bruto']
    const rows = rankMedicos.map(([n, liq, br]) => [n, liq.toFixed(2).replace('.', ','), br.toFixed(2).replace('.', ',')])
    exportCSV([h, ...rows], 'ranking_medicos.csv')
  }

  const handleExportConvs = () => {
    const h = ['Convênio', 'Fat. Líquido', 'Fat. Bruto']
    const rows = rankConvs.map(([n, liq, br]) => [n, liq.toFixed(2).replace('.', ','), br.toFixed(2).replace('.', ',')])
    exportCSV([h, ...rows], 'ranking_convenios.csv')
  }

  const { comissao } = calcComissao(stats.liquido)

  if (!role) return <Login onLogin={setRole} />

  const isAdmin = role === 'admin'

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ...(isAdmin ? [
      { id: 'detalhe', label: 'Registros', icon: FileText },
      { id: 'importar', label: 'Importar', icon: Upload },
    ] : []),
  ]

  return (
    <div className="min-h-screen bg-surface-900 text-slate-200">
      {/* Topbar */}
      <header className="bg-surface-800 border-b border-surface-500 px-6 py-0 flex items-center justify-between h-14 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-white leading-none">BI Produtividade Médica</h1>
            <p className="text-xs text-slate-500 leading-none mt-0.5">
              {months.length > 0 ? months.join(' · ') : 'Nenhum dado importado'}
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition ${activeTab === t.id ? 'bg-surface-600 text-white' : 'text-slate-400 hover:text-white hover:bg-surface-700'}`}
            >
              <t.icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className={`text-xs px-2.5 py-1 rounded-full font-medium ${isAdmin ? 'bg-amber-900/60 text-amber-300 border border-amber-700/50' : 'bg-brand-900/60 text-brand-300 border border-brand-700/50'}`}>
            {isAdmin ? 'Administrador' : 'Comercial'}
          </div>
          <button
            onClick={() => setRole(null)}
            className="p-2 text-slate-500 hover:text-white transition rounded-lg hover:bg-surface-600"
            title="Sair"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile tabs */}
      <div className="md:hidden flex border-b border-surface-500 bg-surface-800">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-xs ${activeTab === t.id ? 'text-brand-400 border-b-2 border-brand-500' : 'text-slate-500'}`}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex gap-5 p-5 max-w-screen-2xl mx-auto">
        {/* Sidebar filters */}
        {activeTab === 'dashboard' && allData.length > 0 && (
          <FilterPanel
            allCRMs={allCRMs}
            allConvs={allConvs}
            months={months}
            {...filters}
          />
        )}

        {/* Main content */}
        <main className="flex-1 min-w-0 space-y-5 fade-in">

          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <>
              {allData.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-surface-700 flex items-center justify-center mb-4">
                    <BarChart3 className="w-8 h-8 text-slate-500" />
                  </div>
                  <h2 className="text-lg font-semibold text-white mb-2">Nenhum dado carregado</h2>
                  <p className="text-sm text-slate-500 mb-5 max-w-sm">
                    {isAdmin
                      ? 'Acesse a aba "Importar" para carregar a primeira planilha CSV.'
                      : 'Aguarde o administrador importar os dados do período.'}
                  </p>
                  {isAdmin && (
                    <button
                      onClick={() => setActiveTab('importar')}
                      className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition"
                    >
                      <Upload className="w-4 h-4" /> Importar planilha
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {/* KPIs */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    <KpiCard label="Fat. Bruto" value={fmtBRL(stats.bruto)} icon={DollarSign} />
                    <KpiCard label="Fat. Líquido" value={fmtBRL(stats.liquido)} icon={TrendingUp} accent />
                    <KpiCard label="Atendimentos" value={stats.count.toLocaleString('pt-BR')} icon={Activity} />
                    <KpiCard label="Médicos ativos" value={stats.medicos} icon={Users} />
                    <KpiCard label="Comissão estimada" value={fmtBRL(comissao)} sub="15% s/ base líq. - 28%" icon={DollarSign} />
                  </div>

                  {/* Commission */}
                  <CommissionPanel liquido={stats.liquido} />

                  {/* Rankings */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <RankingTable
                      title="Ranking de médicos — fat. líquido"
                      data={rankMedicos}
                      color="#3a6fec"
                      onExport={handleExportMedicos}
                    />
                    <RankingTable
                      title="Ranking de convênios — fat. líquido"
                      data={rankConvs}
                      color="#059669"
                      onExport={handleExportConvs}
                    />
                  </div>

                  {/* Temporal */}
                  {isAdmin && months.length > 1 && (
                    <TemporalChart
                      allData={allData}
                      selCRMs={filters.selCRMs}
                      selConvs={filters.selConvs}
                      months={months}
                    />
                  )}

                  {/* Admin extras */}
                  {isAdmin && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <KpiCard label="Total descontos" value={fmtBRL(stats.desc)} />
                      <KpiCard label="Convênios ativos" value={stats.convenios} />
                      <KpiCard label="Ticket médio" value={stats.count > 0 ? fmtBRL(stats.liquido / stats.count) : 'R$ 0,00'} />
                      <KpiCard label="Meses no histórico" value={months.length} />
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* DETAIL TAB */}
          {activeTab === 'detalhe' && isAdmin && (
            <DetailTable data={filtered} />
          )}

          {/* IMPORT TAB */}
          {activeTab === 'importar' && isAdmin && (
            <div className="max-w-2xl">
              <ImportArea months={months} importFile={importFile} removeMonth={removeMonth} />
              {months.length > 0 && (
                <div className="mt-4">
                  <button
                    onClick={() => { if (confirm('Apagar todos os dados? Esta ação não pode ser desfeita.')) clearAll() }}
                    className="text-xs text-red-400 hover:text-red-300 transition flex items-center gap-1"
                  >
                    Limpar todos os dados do sistema
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
