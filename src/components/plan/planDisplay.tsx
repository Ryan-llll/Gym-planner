import { Dumbbell, Info } from "lucide-react";
import type { daySchedule, exercise } from "../../types";
import { Card } from "../ui/Card";

function ExerciseRow({ exercise, index }: { exercise: exercise; index: number }) {
  const rpe = exercise.rpe ?? 8;
  const badgeColor =
    rpe >= 8
      ? "bg-red-500/10 text-red-400"
      : rpe >= 7
        ? "bg-yellow-500/10 text-yellow-400"
        : "bg-green-500/10 text-green-400";

  return (
    <tr className="border-b border-border last:border-b-0">
      <td style={{ padding: "0.75rem 1rem" }}>
        <div style={{ gap: "0.75rem" }} className="flex items-start">
          <span className="text-xs text-muted w-5 shrink-0">{index + 1}.</span>
          <div>
            <p className="font-medium">{exercise.name}</p>
            {exercise.notes && (
              <p
                style={{ marginTop: "0.25rem", gap: "0.375rem" }}
                className="text-xs text-muted flex items-center"
              >
                <Info className="w-3 h-3 shrink-0" />
                {exercise.notes}
              </p>
            )}
          </div>
        </div>
      </td>
      <td style={{ padding: "0.75rem 1rem" }} className="text-center whitespace-nowrap">
        <span className="text-accent font-medium">{exercise.sets}</span>
        <span className="text-muted"> x </span>
        <span>{exercise.reps}</span>
      </td>
      <td style={{ padding: "0.75rem 1rem" }} className="text-center whitespace-nowrap text-muted">
        {exercise.rest}
      </td>
      <td style={{ padding: "0.75rem 1rem" }} className="text-center">
        <span
          className={`inline-flex items-center justify-center w-8 h-6 rounded-md text-xs font-medium ${badgeColor}`}
        >
          {rpe}
        </span>
      </td>
    </tr>
  );
}

function DayCard({ schedule }: { schedule: daySchedule }) {
  return (
    <Card variant="bordered" className="overflow-hidden">
      <div
        style={{ marginBottom: "1rem", gap: "0.5rem" }}
        className="flex flex-col sm:flex-row sm:items-center justify-between"
      >
        <div>
          <h3 className="font-semibold text-lg">{schedule.day}</h3>
          <p className="text-sm text-accent">{schedule.focus}</p>
        </div>
        <div style={{ gap: "0.5rem" }} className="flex items-center text-sm text-muted">
          <Dumbbell className="w-4 h-4 text-accent" />
          <span>{schedule.exercises?.length ?? 0} exercises</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-muted text-xs uppercase tracking-wider border-b border-border">
              <th style={{ padding: "0.5rem 1rem" }} className="text-left font-medium">
                Exercise
              </th>
              <th style={{ padding: "0.5rem 1rem" }} className="text-center font-medium">
                Sets x Reps
              </th>
              <th style={{ padding: "0.5rem 1rem" }} className="text-center font-medium">
                Rest
              </th>
              <th style={{ padding: "0.5rem 1rem" }} className="text-center font-medium">
                RPE
              </th>
            </tr>
          </thead>
          <tbody>
            {(schedule.exercises || []).map((exercise, key) => (
              <ExerciseRow key={key} exercise={exercise} index={key} />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

interface PlanDisplayProps {
  weeklySchedule?: daySchedule[];
}

export function PlanDisplay({ weeklySchedule }: PlanDisplayProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {(weeklySchedule || []).map((schedule, key) => (
        <DayCard key={key} schedule={schedule} />
      ))}
    </div>
  );
}