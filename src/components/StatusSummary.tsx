import type { Status } from "../types";
import { ALL_STATUSES } from "../types";

interface Props {
  counts: Record<Status, number>;
}

export function StatusSummary({ counts }: Props) {
  return (
    <div className="summary">
      {ALL_STATUSES.map((s) => (
        <div key={s} className={`card ${s.toLowerCase()}`}>
          <span className="number">{counts[s]}</span>
          <span className="label">{s}</span>
        </div>
      ))}
    </div>
  );
}
