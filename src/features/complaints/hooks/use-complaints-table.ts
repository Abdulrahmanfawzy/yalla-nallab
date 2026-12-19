"use client"

import { useMemo, useState } from "react"

import { DEFAULT_FILTERS } from "../config/complaint-options"
import { filterComplaints } from "../lib/filter-complaints"
import type { Complaint, ComplaintFilters } from "../types"

export function useComplaintsTable(complaints: Complaint[]) {
  const [filters, setFilters] = useState<ComplaintFilters>(DEFAULT_FILTERS)

  const rows = useMemo(
    () => filterComplaints(complaints, filters),
    [complaints, filters],
  )

  function updateFilters(patch: Partial<ComplaintFilters>) {
    setFilters((current) => ({ ...current, ...patch }))
  }

  return { filters, rows, updateFilters }
}
