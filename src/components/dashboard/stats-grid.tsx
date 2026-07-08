import {
  CalendarDays,
  DollarSign,
  Phone,
  Users,
} from "lucide-react";

import { StatCard } from "./stat-card";

export function StatsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="New Leads"
        value="148"
        change="+12% this week"
        icon={<Users className="h-6 w-6" />}
      />

      <StatCard
        title="Qualified Leads"
        value="63"
        change="+8% this week"
        icon={<Phone className="h-6 w-6" />}
      />

      <StatCard
        title="Appointments"
        value="24"
        change="+5 today"
        icon={<CalendarDays className="h-6 w-6" />}
      />

      <StatCard
        title="Pipeline Value"
        value="$2.4M"
        change="+18% this month"
        icon={<DollarSign className="h-6 w-6" />}
      />
    </div>
  );
}