import { LeftRail } from "@/components/shell/left-rail";
import { TopBar } from "@/components/shell/top-bar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-canvas">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 bg-grid-fade" />
      <div className="pointer-events-none fixed inset-0 noise opacity-[0.6] mix-blend-overlay" />

      <LeftRail />
      <div className="pl-[248px]">
        <TopBar />
        <main className="relative px-6 lg:px-10 py-8 max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
