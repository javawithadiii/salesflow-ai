export function RecentLeads() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold">
        Recent Leads
      </h2>

      <div className="mt-6 space-y-4">
        {[
          "John Anderson",
          "Emily Carter",
          "Michael Brown",
          "Sophia Wilson",
        ].map((lead) => (
          <div
            key={lead}
            className="flex items-center justify-between rounded-xl border border-slate-100 p-4"
          >
            <div>
              <p className="font-medium">{lead}</p>
              <p className="text-sm text-slate-500">
                Interested in Downtown Apartments
              </p>
            </div>

            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
              New
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}