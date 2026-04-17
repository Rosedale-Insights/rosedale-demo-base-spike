import { AppShell } from "./components/layout/AppShell";

// Placeholder home page. V0 replaces this per demo with a client-specific
// dashboard (KPIs + recent activity summary) but should keep the AppShell
// wrapper and overall composition.
export default function HomePage() {
  return (
    <AppShell>
      <h1 className="text-2xl">Home</h1>
      <p className="text-sm text-muted-foreground mt-2">
        This is a placeholder home page. V0 should replace the inner content
        with client-specific KPIs and a recent-activity summary, while
        preserving the AppShell wrapper and the typography scale.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {["Metric A", "Metric B", "Metric C"].map((name) => (
          <div
            key={name}
            className="bg-card border border-border rounded-xl p-4"
          >
            <div className="text-xs text-muted-foreground">{name}</div>
            <div className="text-2xl mt-1">—</div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
