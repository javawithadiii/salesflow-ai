import { Sparkles } from "lucide-react";

export function AIInsights() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-indigo-600" />

        <h2 className="text-lg font-semibold">
          AI Insights
        </h2>
      </div>

      <div className="mt-6 space-y-4">
        <div className="rounded-xl bg-indigo-50 p-4">
          <p className="text-sm font-medium text-indigo-700">
            12 leads haven't been contacted in the last 24 hours.
          </p>
        </div>

        <div className="rounded-xl bg-emerald-50 p-4">
          <p className="text-sm font-medium text-emerald-700">
            Following up today could increase booked appointments.
          </p>
        </div>

        <div className="rounded-xl bg-amber-50 p-4">
          <p className="text-sm font-medium text-amber-700">
            3 conversations have high purchase intent.
          </p>
        </div>
      </div>
    </div>
  );
}