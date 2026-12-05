import { describe, expect, it } from "vitest";
import { toCsv } from "../../src/helpers/csv.helper";
import type { CsvColumn } from "../../src/types/CsvColumn";

type Row = { name: string; count: number | null };

const columns: CsvColumn<Row>[] = [
  { header: "Name", value: row => row.name },
  { header: "Count", value: row => row.count },
];

describe("toCsv", () => {
  it("writes a BOM, the headers then one line per item separated by CRLF", () => {
    expect(toCsv(columns, [{ name: "a", count: 1 }])).toBe("\uFEFFName;Count\r\na;1");
  });

  it("writes null and undefined values as empty cells", () => {
    expect(toCsv(columns, [{ name: "a", count: null }])).toBe("\uFEFFName;Count\r\na;");
  });

  it("quotes values containing the separator, quotes or line breaks", () => {
    const csv = toCsv(columns, [
      { name: "a;b", count: 1 },
      { name: 'say "hi"', count: 2 },
      { name: "line\nbreak", count: 3 },
    ]);

    expect(csv).toBe('\uFEFFName;Count\r\n"a;b";1\r\n"say ""hi""";2\r\n"line\nbreak";3');
  });

  it("uses the given separator", () => {
    expect(
      toCsv(
        columns,
        [
          { name: "a,b", count: 1 },
          { name: "c;d", count: 2 },
        ],
        ",",
      ),
    ).toBe('\uFEFFName,Count\r\n"a,b",1\r\nc;d,2');
  });

  it("writes only the headers when there is no item", () => {
    expect(toCsv(columns, [])).toBe("\uFEFFName;Count");
  });
});
