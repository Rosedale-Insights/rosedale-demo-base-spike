"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";

interface AppShellProps {
  children: ReactNode;
}

// The Rosedale OS shell: 220px fixed sidebar on the left (surface-sidebar bg),
// main content area on a rounded-12px white-ish panel (surface-main). This
// shape is the canonical layout every demo should mirror.
export function AppShell({ children }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-[#1a1a1a]">
      <header className="flex items-center gap-3 h-12 px-4 text-white/90 shrink-0">
        <button
          type="button"
          className="md:hidden"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className="text-xl">☰</span>
        </button>
        <span className="font-semibold tracking-tight text-sm">Rosedale</span>
      </header>

      <div
        className="flex-1 min-h-0 grid"
        style={{ gridTemplateColumns: "220px 1fr" }}
      >
        <aside
          className="hidden md:flex flex-col overflow-hidden"
          style={{ borderRadius: "12px 0 0 12px" }}
        >
          <Sidebar />
        </aside>

        <main
          id="main-content"
          className="overflow-auto bg-surface-main min-w-0 rounded-xl"
          style={{ borderRadius: "0 12px 12px 0" }}
        >
          <div className="max-w-[96rem] mx-auto w-full px-8 pt-5 pb-6 min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
