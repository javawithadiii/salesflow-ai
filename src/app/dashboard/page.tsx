import { AIInsights } from "@/components/dashboard/ai-insights";
import { PageHeader } from "@/components/dashboard/page-header";
import { Pipeline } from "@/components/dashboard/pipeline";
import { RecentLeads } from "@/components/dashboard/recent-leads";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { UpcomingAppointments } from "@/components/dashboard/upcoming-appointments";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Dashboard"
        description="Monitor your leads, appointments, and AI sales performance."
      />

      <StatsGrid />

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Pipeline />
        </div>

        <AIInsights />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <RecentLeads />
        <UpcomingAppointments />
      </div>
    </DashboardLayout>
  );
}