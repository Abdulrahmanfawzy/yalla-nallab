"use client"

import { useUsersTable } from "../hooks/use-users-table"
import type { User } from "../types"
import { AppliedFilters } from "./applied-filters"
import { UsersFiltersPanel } from "./users-filters-panel"
import { UsersPagination } from "./users-pagination"
import { UsersTable } from "./users-table"
import { UsersToolbar } from "./users-toolbar"

export function UsersManagement({ users }: { users: User[] }) {
  const table = useUsersTable(users)

  const showChips = !table.isFiltersOpen && table.appliedChips.length > 0

  return (
    <>
      <section aria-label="قائمة المستخدمين">
        <div
          className={
            table.isFiltersOpen
              ? "rounded-t-[14px] border border-line-strong bg-card px-6 pt-6 pb-2.5"
              : showChips
                ? "rounded-t-[14px] border border-line-strong bg-card px-6 pt-6 pb-4.5"
                : "rounded-t-[14px] border border-line-strong bg-card px-6 pt-6 pb-6"
          }
        >
          <UsersToolbar
            search={table.search}
            onSearchChange={table.changeSearch}
            isFiltersOpen={table.isFiltersOpen}
            onToggleFilters={table.toggleFilters}
          />

          {table.isFiltersOpen && (
            <UsersFiltersPanel
              filters={table.draftFilters}
              cityOptions={table.cityOptions}
              onChange={table.updateDraft}
              onApply={table.applyFilters}
              onReset={table.resetFilters}
            />
          )}

          {showChips && (
            <AppliedFilters
              chips={table.appliedChips}
              onRemove={table.removeFilter}
              onClearAll={table.resetFilters}
            />
          )}
        </div>

        <div className="rounded-b-[14px] border border-t-0 border-line-strong bg-card px-6 py-8">
          <UsersTable users={table.rows} />
        </div>
      </section>

      <UsersPagination
        page={table.page}
        pageCount={table.pageCount}
        pageSize={table.pageSize}
        from={table.from}
        to={table.to}
        total={table.total}
        onPageChange={table.changePage}
        onPageSizeChange={table.changePageSize}
      />
    </>
  )
}
