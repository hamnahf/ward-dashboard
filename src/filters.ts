import type { Filters, Patient, Status } from "./types";
import { ALL_STATUSES } from "./types";

/** Return only the patients that match the current filters. */
export function filterPatients(patients: Patient[], filters: Filters): Patient[] {
  const search = filters.search.trim().toLowerCase();

  return patients.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search);
    const matchesWard = filters.ward === "All" || p.ward === filters.ward;
    const matchesStatus = filters.status === "All" || p.status === filters.status;
    return matchesSearch && matchesWard && matchesStatus;
  });
}

/** Count how many patients have each status. */
export function countByStatus(patients: Patient[]): Record<Status, number> {
  const counts: Record<Status, number> = { Stable: 0, Observation: 0, Critical: 0 };
  for (const p of patients) {
    counts[p.status] += 1;
  }
  return counts;
}

/** The list of ward names, without duplicates, in alphabetical order. */
export function listWards(patients: Patient[]): string[] {
  return [...new Set(patients.map((p) => p.ward))].sort();
}

/** Return a new list where one patient has a new status. (The old list is not changed.) */
export function updateStatus(patients: Patient[], id: number, status: Status): Patient[] {
  if (!ALL_STATUSES.includes(status)) return patients;
  return patients.map((p) => (p.id === id ? { ...p, status } : p));
}
