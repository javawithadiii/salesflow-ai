import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex flex-1 flex-col">
        <Header />

        <div className="p-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>

          <p className="mt-2 text-muted-foreground">
            Welcome to SalesFlow AI.
          </p>
        </div>
      </main>
    </div>
  );
}