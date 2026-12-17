"use client"

import { useMemo, useState } from "react"

import { DEFAULT_FILTERS } from "../config/filter-options"
import {
  buildAppliedChips,
  filterUsers,
  getCityOptions,
  resetFilterKey,
} from "../lib/filter-users"
import type { FilterKey, User, UsersFilters } from "../types"

export function useUsersTable(users: User[]) {
  const [search, setSearch] = useState("")
  const [draftFilters, setDraftFilters] = useState<UsersFilters>(DEFAULT_FILTERS)
  const [appliedFilters, setAppliedFilters] =
    useState<UsersFilters>(DEFAULT_FILTERS)
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const cityOptions = useMemo(() => getCityOptions(users), [users])
  const appliedChips = useMemo(
    () => buildAppliedChips(appliedFilters),
    [appliedFilters],
  )
  const filteredUsers = useMemo(
    () => filterUsers(users, search, appliedFilters),
    [users, search, appliedFilters],
  )

  const pageCount = Math.max(1, Math.ceil(filteredUsers.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const startIndex = (currentPage - 1) * pageSize
  const rows = filteredUsers.slice(startIndex, startIndex + pageSize)

  function changeSearch(value: string) {
    setSearch(value)
    setPage(1)
  }

  function toggleFilters() {
    setIsFiltersOpen((open) => !open)
  }

  function updateDraft(patch: Partial<UsersFilters>) {
    setDraftFilters((current) => ({ ...current, ...patch }))
  }

  function applyFilters() {
    setAppliedFilters(draftFilters)
    setIsFiltersOpen(false)
    setPage(1)
  }

  function resetFilters() {
    setDraftFilters(DEFAULT_FILTERS)
    setAppliedFilters(DEFAULT_FILTERS)
    setPage(1)
  }

  function removeFilter(key: FilterKey) {
    setAppliedFilters((current) => resetFilterKey(current, key))
    setDraftFilters((current) => resetFilterKey(current, key))
    setPage(1)
  }

  function changePageSize(size: number) {
    setPageSize(size)
    setPage(1)
  }

  return {
    search,
    draftFilters,
    isFiltersOpen,
    cityOptions,
    appliedChips,
    rows,
    total: filteredUsers.length,
    page: currentPage,
    pageCount,
    pageSize,
    from: rows.length ? startIndex + 1 : 0,
    to: startIndex + rows.length,
    changeSearch,
    toggleFilters,
    updateDraft,
    applyFilters,
    resetFilters,
    removeFilter,
    changePage: setPage,
    changePageSize,
  }
}
