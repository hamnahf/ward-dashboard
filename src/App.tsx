import { useMemo, useState } from "react";
import { PatientTable } from "./components/PatientTable";
import { SearchBar } from "./components/SearchBar";
import { StatusSummary } from "./components/StatusSummary";
import { initialPatients } from "./data";
import { countByStatus, filterPatients, listWards, updateStatus } from "./filters";
import type { Filters, Status } from "./types";

export default function App() {
  // "State" = data that can change. When it changes, React redraws the page.
  const [patients, setPatients] = useState(initialPatients);
  const [filters, setFilters] = useState<Filters>({ search: "", ward: "All", status: "All" });

  const visible = useMemo(() => filterPatients(patients, filters), [patients, filters]);
  const wards = useMemo(() => listWards(patients), [patients]);

  function handleStatusChange(id: number, status: Status) {
    setPatients((current) => updateStatus(current, id, status));
  }

  return (
    <main>
      <h1>Ward Dashboard</h1>
      <p className="note">Demo with made-up patient data.</p>

      <StatusSummary counts={countByStatus(patients)} />
      <SearchBar filters={filters} wards={wards} onChange={setFilters} />

      <p className="count">
        Showing {visible.length} of {patients.length} patients
      </p>
      <PatientTable patients={visible} onStatusChange={handleStatusChange} />
    </main>
  );
}
