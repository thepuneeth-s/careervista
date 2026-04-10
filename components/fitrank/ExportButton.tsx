"use client";

import { Download } from "lucide-react";
import { exportToCsv } from "@/lib/exporter";

type ExportButtonProps = {
  rows?: Array<Record<string, unknown>>;
  fileName?: string;
};

export function ExportButton({ rows = [], fileName = "fitrank-ranked-candidates.csv" }: ExportButtonProps) {
  const hasRows = rows.length > 0;

  function handleExport() {
    if (!hasRows) return;

    const csv = exportToCsv(rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      onClick={handleExport}
      disabled={!hasRows}
      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span className="inline-flex items-center gap-2">
        <Download className="h-4 w-4" />
        Export ranked CSV
      </span>
    </button>
  );
}