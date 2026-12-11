import { describe, expect, it } from "vitest";
import { countByStatus, filterPatients, listWards, updateStatus } from "./filters";
import type { Filters, Patient } from "./types";

const patients: Patient[] = [
  { id: 1, name: "Anna Keller", age: 54, ward: "Cardiology", status: "Stable" },
  { id: 2, name: "Jonas Weber", age: 67, ward: "Cardiology", status: "Critical" },
  { id: 3, name: "Mira Hoffmann", age: 41, ward: "Neurology", status: "Stable" },
];

const noFilter: Filters = { search: "", ward: "All", status: "All" };

describe("filterPatients", () => {
  it("returns everyone when no filter is set", () => {
    expect(filterPatients(patients, noFilter)).toHaveLength(3);
  });

  it("searches by name and ignores upper/lower case", () => {
    const result = filterPatients(patients, { ...noFilter, search: "ANNA" });
    expect(result.map((p) => p.id)).toEqual([1]);
  });

  it("filters by ward and status together", () => {
    const result = filterPatients(patients, { search: "", ward: "Cardiology", status: "Critical" });
    expect(result.map((p) => p.id)).toEqual([2]);
  });
});

describe("other helpers", () => {
  it("counts patients per status", () => {
    expect(countByStatus(patients)).toEqual({ Stable: 2, Observation: 0, Critical: 1 });
  });

  it("lists each ward once", () => {
    expect(listWards(patients)).toEqual(["Cardiology", "Neurology"]);
  });

  it("updates one patient without changing the original list", () => {
    const updated = updateStatus(patients, 1, "Observation");
    expect(updated[0].status).toBe("Observation");
    expect(patients[0].status).toBe("Stable");
  });
});
