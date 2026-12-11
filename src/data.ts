import type { Patient } from "./types";

// Made-up patients. No real patient data is used anywhere in this project.
export const initialPatients: Patient[] = [
  { id: 1, name: "Anna Keller", age: 54, ward: "Cardiology", status: "Stable" },
  { id: 2, name: "Jonas Weber", age: 67, ward: "Cardiology", status: "Observation" },
  { id: 3, name: "Mira Hoffmann", age: 41, ward: "Neurology", status: "Stable" },
  { id: 4, name: "Lukas Brandt", age: 73, ward: "Neurology", status: "Critical" },
  { id: 5, name: "Sofia Neumann", age: 29, ward: "Orthopedics", status: "Stable" },
  { id: 6, name: "Elias Vogel", age: 58, ward: "Orthopedics", status: "Observation" },
  { id: 7, name: "Hannah Becker", age: 80, ward: "Cardiology", status: "Critical" },
  { id: 8, name: "Noah Schulz", age: 36, ward: "Neurology", status: "Observation" },
  { id: 9, name: "Clara Fischer", age: 62, ward: "Orthopedics", status: "Stable" },
  { id: 10, name: "Paul Wagner", age: 49, ward: "Cardiology", status: "Stable" },
];
