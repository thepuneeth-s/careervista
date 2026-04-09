import { Download } from "lucide-react";

export function ExportButton() {
  return (
    <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10">
      <span className="inline-flex items-center gap-2">
        <Download className="h-4 w-4" />
        Export ranked CSV
      </span>
    </button>
  );
}