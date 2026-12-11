import { ComboField } from "@/components/editor/ComboField";
import { useFieldVisibility } from "@/hooks/useFieldVisibility";
import { COMPLEXITY_PRESETS } from "@/lib/presets";
import { cn } from "@/lib/utils";

// Static class names so Tailwind keeps them; picked by how many boxes are shown.
const GRID_COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

interface ComplexityFieldsProps {
  bruteForceTimeComplexity: string;
  bruteForceSpaceComplexity: string;
  timeComplexity: string;
  spaceComplexity: string;
  onChange: (patch: {
    bruteForceTimeComplexity?: string;
    bruteForceSpaceComplexity?: string;
    timeComplexity?: string;
    spaceComplexity?: string;
  }) => void;
}

export function ComplexityFields({
  bruteForceTimeComplexity,
  bruteForceSpaceComplexity,
  timeComplexity,
  spaceComplexity,
  onChange,
}: ComplexityFieldsProps) {
  const show = useFieldVisibility();
  const fields = [
    show("bruteForceTimeComplexity") && (
      <ComboField
        key="bft"
        label="Brute Force Time"
        value={bruteForceTimeComplexity}
        onChange={(value) => onChange({ bruteForceTimeComplexity: value })}
        presets={COMPLEXITY_PRESETS}
        placeholder="e.g. O(n^2)"
      />
    ),
    show("bruteForceSpaceComplexity") && (
      <ComboField
        key="bfs"
        label="Brute Force Space"
        value={bruteForceSpaceComplexity}
        onChange={(value) => onChange({ bruteForceSpaceComplexity: value })}
        presets={COMPLEXITY_PRESETS}
        placeholder="e.g. O(1)"
      />
    ),
    show("timeComplexity") && (
      <ComboField
        key="t"
        label="Optimal Time"
        value={timeComplexity}
        onChange={(value) => onChange({ timeComplexity: value })}
        presets={COMPLEXITY_PRESETS}
        placeholder="e.g. O(n)"
      />
    ),
    show("spaceComplexity") && (
      <ComboField
        key="s"
        label="Optimal Space"
        value={spaceComplexity}
        onChange={(value) => onChange({ spaceComplexity: value })}
        presets={COMPLEXITY_PRESETS}
        placeholder="e.g. O(1)"
      />
    ),
  ].filter(Boolean);

  // Every complexity box is unticked in Layout: drop the whole section.
  if (fields.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 border-b border-border p-4">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Complexity
      </h3>

      <div className={cn("grid gap-4", GRID_COLS[fields.length])}>{fields}</div>
    </div>
  );
}
