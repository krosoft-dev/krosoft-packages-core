import type { CsvColumn } from "../types/CsvColumn";

const CSV_BOM = "\uFEFF";

const escapeCsvValue = (value: string | number | null | undefined, separator: string): string => {
  const text = value === null || value === undefined ? "" : String(value);
  return text.includes(separator) || /["\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** Contenu CSV (BOM UTF-8, séparateur `;` par défaut) lisible tel quel par Excel en locale française. */
export const toCsv = <T>(columns: CsvColumn<T>[], items: T[], separator: string = ";"): string => {
  const lines = [
    columns.map(column => escapeCsvValue(column.header, separator)),
    ...items.map(item => columns.map(column => escapeCsvValue(column.value(item), separator))),
  ];
  return CSV_BOM + lines.map(line => line.join(separator)).join("\r\n");
};
