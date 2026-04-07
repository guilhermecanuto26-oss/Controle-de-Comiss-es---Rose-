// Parses semicolon-delimited CSV with Latin-1 encoding support
export function parseCSV(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim())
  if (lines.length < 2) return []

  const header = splitLine(lines[0]).map(h => h.replace(/"/g, '').trim())

  const rows = []
  for (let i = 1; i < lines.length; i++) {
    const vals = splitLine(lines[i])
    if (vals.length < 8) continue

    const raw = {}
    header.forEach((h, idx) => {
      raw[h] = (vals[idx] || '').replace(/"/g, '').trim()
    })

    const crm = raw['CRMs'] || raw['CRM'] || ''
    const medico = raw['Médicos'] || raw['Medicos'] || ''
    const convNome = raw['Nome do convênio'] || raw['Nome do convenio'] || ''
    const convCod = raw['Código do convênio'] || raw['Codigo do convenio'] || ''
    const descricao = raw['Descricao'] || raw['Descrição'] || ''
    const paciente = raw['Nome do paciente'] || ''
    const data = raw['Data Cadastro'] || ''
    const os = raw['Código da OS'] || raw['Codigo da OS'] || ''
    const bruto = parseVal(raw['Valor bruto'])
    const desc = parseVal(raw['Desconto'])
    const liquido = parseVal(raw['Valor liquido'] || raw['Valor líquido'])

    rows.push({ crm, medico, convNome, convCod, descricao, paciente, data, os, bruto, desc, liquido })
  }
  return rows
}

function splitLine(line) {
  const res = []
  let cur = ''
  let inq = false
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    if (c === '"') { inq = !inq }
    else if (c === ';' && !inq) { res.push(cur); cur = '' }
    else cur += c
  }
  res.push(cur)
  return res
}

export function parseVal(s) {
  if (!s) return 0
  return parseFloat(s.toString().replace(/\./g, '').replace(',', '.')) || 0
}

export function guessMonth(rows, filename) {
  const fn = filename.replace(/\.csv$/i, '')
  const mMap = { jan:'Jan', fev:'Fev', mar:'Mar', abr:'Abr', mai:'Mai', jun:'Jun', jul:'Jul', ago:'Ago', set:'Set', out:'Out', nov:'Nov', dez:'Dez' }
  for (const [k, v] of Object.entries(mMap)) {
    if (fn.toLowerCase().includes(k)) {
      const year = fn.match(/\d{4}/)
      return v + (year ? '/' + year[0] : '')
    }
  }
  const numMatch = fn.match(/(\d{4})[-_]?(\d{2})|(\d{2})[-_]?(\d{4})/)
  if (numMatch) {
    const [, y1, m1, m2, y2] = numMatch
    const year = y1 || y2
    const month = m1 || m2
    const mNames = ['','Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']
    return (mNames[parseInt(month)] || month) + '/' + year
  }
  if (rows.length > 0) {
    const d = rows[0].data || ''
    const m = d.match(/\d{2}\/(\d{2})\/(\d{4})/)
    if (m) {
      const mNames = ['','Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']
      return (mNames[parseInt(m[1])] || m[1]) + '/' + m[2]
    }
  }
  return 'Mês ' + Date.now()
}

export function fmtBRL(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 })
}

export function fmtK(v) {
  if (Math.abs(v) >= 1_000_000) return 'R$ ' + (v / 1_000_000).toFixed(1) + 'M'
  if (Math.abs(v) >= 1_000) return 'R$ ' + (v / 1_000).toFixed(1) + 'k'
  return fmtBRL(v)
}

export function calcComissao(liquido) {
  const impostos = liquido * 0.28
  const base = liquido - impostos
  const comissao = base * 0.15
  return { liquido, impostos, base, comissao }
}

export function exportCSV(rows, filename) {
  const bom = '\uFEFF'
  const content = bom + rows.map(r => r.join(';')).join('\n')
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
