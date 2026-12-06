import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Calendar, Dumbbell, RefreshCw, Target, TrendingUp } from "lucide-react";
import { PlanDisplay } from "../components/plan/planDisplay";

export default function Profile() {
  const { user, isLoading, plan, generatePlan } = useAuth();
  const [isRegenerating, setIsRegenerating] = useState(false);

  if (!user && !isLoading) {
    return <Navigate to="/auth/sign-in" replace />;
  } 

  if (isLoading) {
    return <div style={{ paddingTop: "120px", color: "#fafafa" }}>Loading...</div>;
  }

  if (!plan) {
    return <Navigate to="/onboarding" replace />;
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  async function handleRegenerate() {
    setIsRegenerating(true);
    try {
      await generatePlan();
    } finally {
      setIsRegenerating(false);
    }
  }

  return (
    <div
      style={{ paddingTop: "120px", paddingBottom: "3rem", color: "#fafafa" }}
      className="min-h-screen px-6"
    >
      <div className="max-w-4xl mx-auto">
        <div
          style={{ marginBottom: "2rem", gap: "1rem" }}
          className="flex flex-col md:flex-row md:items-center justify-between"
        >
          <div>
            <h1
              style={{ fontSize: "1.875rem", lineHeight: "2.25rem", marginBottom: "0.25rem" }}
              className="font-bold"
            >
              Your Training Plan
            </h1>
            <p className="text-muted">
              Version {plan.version} • Created {formatDate(plan.createdAt)}
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={handleRegenerate}
            disabled={isRegenerating}
            style={{ gap: "0.5rem", padding: "0.625rem 1rem" }}
          >
            <RefreshCw className={`w-4 h-4 ${isRegenerating ? "animate-spin" : ""}`} />
            {isRegenerating ? "Regenerating..." : "Regenerate Plan"}
          </Button>
        </div>

        <div style={{ marginBottom: "2rem", gap: "1rem" }} className="grid md:grid-cols-4">
          <Card variant="bordered" style={{ gap: "0.75rem" }} className="flex items-center">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted">Goal</p>
              <p className="font-medium text-sm">{plan.overview.goal}</p>
            </div>
          </Card>

          <Card variant="bordered" style={{ gap: "0.75rem" }} className="flex items-center">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted">Frequency</p>
              <p className="font-medium text-sm">{plan.overview.frequency}</p>
            </div>
          </Card>

          <Card variant="bordered" style={{ gap: "0.75rem" }} className="flex items-center">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <Dumbbell className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted">Split</p>
              <p className="font-medium text-sm">{plan.overview.split}</p>
            </div>
          </Card>

          <Card variant="bordered" style={{ gap: "0.75rem" }} className="flex items-center">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted">Version</p>
              <p className="font-medium text-sm">{plan.version}</p>
            </div>
          </Card>
        </div>

        <Card variant="bordered" style={{ marginBottom: "2rem" }}>
          <h2 style={{ marginBottom: "0.5rem" }} className="font-semibold text-lg">
            Program Notes
          </h2>
          <p className="text-muted text-sm leading-relaxed">{plan.overview.notes}</p>
        </Card>

        <h2 style={{ marginBottom: "1rem" }} className="font-semibold text-xl">
          Weekly Schedule
        </h2>
        <PlanDisplay
          weeklySchedule={plan.weeklySchedule ?? (plan as any).weekly_schedule}
        />

        <Card variant="bordered" style={{ marginTop: "2rem" }}>
          <h2 style={{ marginBottom: "0.5rem" }} className="font-semibold text-lg">
            Progression Strategy
          </h2>
          <p className="text-muted text-sm leading-relaxed">{plan.progression}</p>
        </Card>
      </div>
    </div>
  );
}