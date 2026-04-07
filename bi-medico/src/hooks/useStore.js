import { useState, useCallback, useMemo } from 'react'
import { parseCSV, guessMonth } from '../utils'

const STORAGE_KEY = 'bi_medico_data_v2'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { allData: [], months: [] }
    return JSON.parse(raw)
  } catch { return { allData: [], months: [] } }
}

function saveToStorage(allData, months) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ allData, months })) } catch {}
}

export function useStore() {
  const initial = loadFromStorage()
  const [allData, setAllDataRaw] = useState(initial.allData)
  const [months, setMonths] = useState(initial.months)

  const allCRMs = useMemo(() => {
    const map = {}
    allData.forEach(r => { map[r.crm] = r.medico })
    return Object.entries(map).sort((a, b) => a[1].localeCompare(b[1]))
  }, [allData])

  const allConvs = useMemo(() => {
    return [...new Set(allData.map(r => r.convNome))].sort()
  }, [allData])

  const allDescricoes = useMemo(() => {
    return [...new Set(allData.map(r => r.descricao))].sort()
  }, [allData])

  const importFile = useCallback((file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const rows = parseCSV(e.target.result)
          if (!rows.length) { reject('Arquivo sem dados válidos'); return }
          const month = guessMonth(rows, file.name)
          const tagged = rows.map(r => ({ ...r, _month: month }))
          setAllDataRaw(prev => {
            const filtered = prev.filter(r => r._month !== month)
            const next = [...filtered, ...tagged]
            setMonths(prevM => {
              const nextM = prevM.includes(month) ? prevM : [...prevM, month]
              saveToStorage(next, nextM)
              return nextM
            })
            return next
          })
          resolve({ month, count: rows.length })
        } catch (err) { reject(err) }
      }
      reader.onerror = reject
      reader.readAsText(file, 'latin1')
    })
  }, [])

  const removeMonth = useCallback((month) => {
    setAllDataRaw(prev => {
      const next = prev.filter(r => r._month !== month)
      setMonths(prevM => {
        const nextM = prevM.filter(m => m !== month)
        saveToStorage(next, nextM)
        return nextM
      })
      return next
    })
  }, [])

  const clearAll = useCallback(() => {
    setAllDataRaw([])
    setMonths([])
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return { allData, months, allCRMs, allConvs, allDescricoes, importFile, removeMonth, clearAll }
}
