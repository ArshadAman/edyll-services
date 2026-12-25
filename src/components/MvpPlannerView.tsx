"use client";

import { useState } from "react";
import { DemoModal } from "@/components/DemoModal";
import { DemosSection } from "@/components/DemosSection";
import { SubpageShell } from "@/components/SubpageShell";

export function MvpPlannerView() {
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <SubpageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "MVP Planner", href: "/mvp-planner" },
      ]}
    >
      <DemosSection onOpenDemo={() => setDemoOpen(true)} />
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </SubpageShell>
  );
}
