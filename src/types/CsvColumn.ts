/** Colonne d'un export CSV : en-tête (déjà traduit) et valeur d'une ligne. */
export interface CsvColumn<T> {
  header: string;
  value: (item: T) => string | number | null | undefined;
}
