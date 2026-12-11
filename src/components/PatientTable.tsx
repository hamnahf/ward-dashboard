import type { Patient, Status } from "../types";
import { ALL_STATUSES } from "../types";

interface Props {
  patients: Patient[];
  onStatusChange: (id: number, status: Status) => void;
}

export function PatientTable({ patients, onStatusChange }: Props) {
  if (patients.length === 0) {
    return <p className="empty">No patients match your filters.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Ward</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {patients.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>{p.age}</td>
            <td>{p.ward}</td>
            <td>
              <select
                aria-label={`Status of ${p.name}`}
                className={`badge ${p.status.toLowerCase()}`}
                value={p.status}
                onChange={(e) => onStatusChange(p.id, e.target.value as Status)}
              >
                {ALL_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
