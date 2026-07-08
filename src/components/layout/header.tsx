import { Bell, Search, UserCircle2 } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      {/* Search */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search leads..."
          className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 outline-none transition focus:border-black"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        <button className="relative">
          <Bell className="h-5 w-5 text-gray-600" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="flex items-center gap-2">
          <UserCircle2 className="h-8 w-8 text-gray-700" />

          <div>
            <p className="text-sm font-semibold">Aditya</p>
            <p className="text-xs text-gray-500">Founder</p>
          </div>
        </div>
      </div>
    </header>
  );
}
