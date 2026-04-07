import { useState, useMemo, useEffect } from 'react'

export function useFilters(allData, allCRMs, allConvs, months) {
  const [selCRMs, setSelCRMs] = useState(new Set())
  const [selConvs, setSelConvs] = useState(new Set())
  const [selMonths, setSelMonths] = useState(new Set())

  // Auto-select all when data changes
  useEffect(() => {
    setSelCRMs(new Set(allCRMs.map(([crm]) => crm)))
  }, [allCRMs])

  useEffect(() => {
    setSelConvs(new Set(allConvs))
  }, [allConvs])

  useEffect(() => {
    setSelMonths(new Set(months))
  }, [months])

  const filtered = useMemo(() => {
    return allData.filter(r =>
      selCRMs.has(r.crm) &&
      selConvs.has(r.convNome) &&
      selMonths.has(r._month)
    )
  }, [allData, selCRMs, selConvs, selMonths])

  const toggleCRM = (crm) => setSelCRMs(prev => { const s = new Set(prev); s.has(crm) ? s.delete(crm) : s.add(crm); return s })
  const toggleConv = (c) => setSelConvs(prev => { const s = new Set(prev); s.has(c) ? s.delete(c) : s.add(c); return s })
  const toggleMonth = (m) => setSelMonths(prev => { const s = new Set(prev); s.has(m) ? s.delete(m) : s.add(m); return s })

  const selectAllCRMs = () => setSelCRMs(new Set(allCRMs.map(([crm]) => crm)))
  const clearCRMs = () => setSelCRMs(new Set())
  const selectAllConvs = () => setSelConvs(new Set(allConvs))
  const clearConvs = () => setSelConvs(new Set())
  const selectAllMonths = () => setSelMonths(new Set(months))
  const clearMonths = () => setSelMonths(new Set())

  return {
    selCRMs, selConvs, selMonths,
    filtered,
    toggleCRM, toggleConv, toggleMonth,
    selectAllCRMs, clearCRMs,
    selectAllConvs, clearConvs,
    selectAllMonths, clearMonths,
  }
}
