import { useState } from 'react'
import { Lock, BarChart3 } from 'lucide-react'

const CREDENTIALS = {
  admin: { password: 'admin2024', role: 'admin' },
  comercial: { password: 'comercial2024', role: 'comercial' },
}

export default function Login({ onLogin }) {
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setTimeout(() => {
      const cred = CREDENTIALS[user.trim().toLowerCase()]
      if (cred && cred.password === pass) {
        onLogin(cred.role)
      } else {
        setError('Usuário ou senha inválidos')
        setLoading(false)
      }
    }, 600)
  }

  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center mb-4 shadow-lg shadow-brand-900/50">
            <BarChart3 className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-semibold text-white tracking-tight">BI Produtividade Médica</h1>
          <p className="text-sm text-slate-500 mt-1">Acesse sua conta para continuar</p>
        </div>

        {/* Card */}
        <div className="bg-surface-800 border border-surface-500 rounded-2xl p-7 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Usuário</label>
              <input
                type="text"
                value={user}
                onChange={e => setUser(e.target.value)}
                placeholder="admin / comercial"
                className="w-full bg-surface-700 border border-surface-400 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">Senha</label>
              <input
                type="password"
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-surface-700 border border-surface-400 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-950/50 border border-red-800/60 rounded-lg px-3.5 py-2.5">
                <span className="text-red-400 text-xs">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !user || !pass}
              className="w-full bg-brand-600 hover:bg-brand-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium text-sm py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              {loading ? 'Verificando...' : 'Entrar'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          Acesso restrito — usuários autorizados
        </p>
      </div>
    </div>
  )
}
