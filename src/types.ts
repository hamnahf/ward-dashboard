// The "shape" of our data. TypeScript checks that we use it correctly everywhere.

export type Status = "Stable" | "Observation" | "Critical";

export const ALL_STATUSES: Status[] = ["Stable", "Observation", "Critical"];

export interface Patient {
  id: number;
  name: string;
  age: number;
  ward: string;
  status: Status;
}

// A filter can be "All" (show everything) or one specific value.
export interface Filters {
  search: string;
  ward: string; // "All" or a ward name
  status: Status | "All";
}
