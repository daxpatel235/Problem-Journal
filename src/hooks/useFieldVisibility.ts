import { useCallback, useMemo } from "react";
import type { LayoutFieldId } from "@/lib/layout";
import { useSettingsStore } from "@/stores/settingsStore";

/** `isVisible("timeComplexity")` → whether that field is ticked in Layout. */
export function useFieldVisibility() {
  const hiddenFields = useSettingsStore((s) => s.hiddenFields);
  const hidden = useMemo(() => new Set(hiddenFields), [hiddenFields]);
  return useCallback((id: LayoutFieldId) => !hidden.has(id), [hidden]);
}
