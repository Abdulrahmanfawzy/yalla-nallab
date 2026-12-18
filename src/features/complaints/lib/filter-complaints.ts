import type { Complaint, ComplaintFilters } from "../types"

export function filterComplaints(
  complaints: Complaint[],
  filters: ComplaintFilters,
) {
  const query = filters.search.trim().toLowerCase()

  return complaints.filter(
    (complaint) =>
      (!query ||
        complaint.code.toLowerCase().includes(query) ||
        complaint.user.toLowerCase().includes(query)) &&
      (filters.status === "all" || complaint.status === filters.status) &&
      (filters.priority === "all" || complaint.priority === filters.priority) &&
      (filters.category === "all" || complaint.category === filters.category),
  )
}
