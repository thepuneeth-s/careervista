import Papa from "papaparse";

export function exportToCsv<T extends Record<string, unknown>>(rows: T[]) {
  return Papa.unparse(rows);
}