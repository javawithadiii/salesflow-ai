import { Bell, Plus, Search, UserCircle2 } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div className="relative w-full max-w-md">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

        <input
          placeholder="Search leads..."
          className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700">
          <Plus className="h-4 w-4" />
          New Lead
        </button>

        <button className="rounded-xl p-2 transition hover:bg-slate-100">
          <Bell className="h-5 w-5 text-slate-600" />
        </button>

        <div className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-slate-100">
          <UserCircle2 className="h-10 w-10 text-slate-600" />

          <div>
            <p className="text-sm font-semibold">Aditya</p>
            <p className="text-xs text-slate-500">
              Founder
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}