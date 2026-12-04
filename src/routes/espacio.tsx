import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Shell } from "@/components/visibility/shell";
import { useVis, useVisibilityReady } from "@/lib/visibility/store";

export const Route = createFileRoute("/espacio")({
  component: EspacioPage,
});

function EspacioPage() {
  const ready = useVisibilityReady();
  const profile = useVis((s) => s.profile);
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && !profile) void navigate({ to: "/" });
  }, [ready, profile, navigate]);

  if (!ready || !profile) return <main className="min-h-screen bg-paper" />;
  return <Shell />;
}
