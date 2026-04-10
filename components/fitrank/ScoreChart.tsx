"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ScoreDistributionEntry } from "@/types/fitrank";

const DEFAULT_DISTRIBUTION: ScoreDistributionEntry[] = [
  { range: "90-100", count: 3 },
  { range: "80-89", count: 5 },
  { range: "70-79", count: 8 },
  { range: "60-69", count: 6 },
  { range: "<60", count: 2 },
];

const BAR_COLORS = ["#10B981", "#34D399", "#6366F1", "#818CF8", "#EF4444"];

type ScoreChartProps = {
  distribution?: ScoreDistributionEntry[];
};

export function ScoreChart({ distribution = DEFAULT_DISTRIBUTION }: ScoreChartProps) {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Similarity distribution</h2>
      <p className="mt-2 text-sm text-slate-300">Candidate count by match-score bucket for quick pipeline quality checks.</p>
      {distribution.length === 0 ? (
        <p className="mt-6 text-sm text-slate-300">Run FitRank analysis to view score distribution.</p>
      ) : (
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={distribution} barCategoryGap={16}>
              <CartesianGrid stroke="rgba(148,163,184,0.2)" strokeDasharray="4 4" />
              <XAxis dataKey="range" tick={{ fill: "#CBD5E1", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fill: "#CBD5E1", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(148,163,184,0.08)" }}
                contentStyle={{
                  background: "rgba(15,23,42,0.95)",
                  border: "1px solid rgba(148,163,184,0.25)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                {distribution.map((entry, index) => (
                  <Cell key={`${entry.range}-${entry.count}`} fill={BAR_COLORS[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}