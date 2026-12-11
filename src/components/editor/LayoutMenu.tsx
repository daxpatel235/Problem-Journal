import { useState } from "react";
import { toast } from "sonner";
import { LayoutListIcon, SaveIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ALL_LAYOUT_FIELD_IDS, LAYOUT_GROUPS, type LayoutFieldId } from "@/lib/layout";
import { useSettingsStore } from "@/stores/settingsStore";

function sameFields(a: LayoutFieldId[], b: LayoutFieldId[]) {
  if (a.length !== b.length) return false;
  const set = new Set(a);
  return b.every((id) => set.has(id));
}

/**
 * The list of tick boxes. Used in the editor's Layout pop-up and in Settings.
 *
 * Ticking and unticking only changes a draft here. Nothing changes on the
 * problem page until Save is pressed; then the layout is stored and used for
 * every problem, new ones included. Closing without saving throws the draft away.
 */
export function LayoutChecklist({ onSaved }: { onSaved?: () => void }) {
  const savedHidden = useSettingsStore((s) => s.hiddenFields);
  const setHiddenFields = useSettingsStore((s) => s.setHiddenFields);
  const [draft, setDraft] = useState<LayoutFieldId[]>(savedHidden);

  const isVisible = (id: LayoutFieldId) => !draft.includes(id);
  const setVisible = (id: LayoutFieldId, visible: boolean) =>
    setDraft((current) =>
      visible ? current.filter((f) => f !== id) : current.includes(id) ? current : [...current, id],
    );

  const hasChanges = !sameFields(draft, savedHidden);

  function handleSave() {
    setHiddenFields(draft);
    toast.success("Layout saved — used for every problem, including new ones");
    onSaved?.();
  }

  return (
    <div className="flex flex-col gap-3">
      {LAYOUT_GROUPS.map((group) => {
        const ids = group.fields.map((f) => f.id);
        const allOn = ids.every(isVisible);
        return (
          <div key={group.title} className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {group.title}
              </span>
              <button
                type="button"
                className="text-[11px] text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:underline"
                onClick={() => {
                  const others = draft.filter((id) => !ids.includes(id));
                  setDraft(allOn ? [...others, ...ids] : others);
                }}
              >
                {allOn ? "Hide all" : "Show all"}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
              {group.fields.map((field) => (
                <label
                  key={field.id}
                  className="flex cursor-pointer items-center gap-2 rounded px-1 py-0.5 text-xs hover:bg-hover"
                >
                  <Checkbox
                    checked={isVisible(field.id)}
                    onCheckedChange={(checked: boolean) => setVisible(field.id, checked)}
                  />
                  <span className="truncate">{field.label}</span>
                </label>
              ))}
            </div>
          </div>
        );
      })}

      <div className="flex items-center justify-between gap-2 border-t border-border pt-2">
        <p className="text-[11px] leading-snug text-muted-foreground">
          {hasChanges
            ? "Unsaved changes. Press Save to apply them to every problem."
            : "Hidden fields keep their notes. Tick them again to bring them back."}
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="h-6 px-2 text-xs"
            disabled={draft.length === 0}
            onClick={() => setDraft([])}
          >
            Reset
          </Button>
          <Button
            type="button"
            size="sm"
            className="h-6 gap-1 px-2 text-xs"
            disabled={!hasChanges}
            onClick={handleSave}
          >
            <SaveIcon className="size-3" />
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}

/** The "Layout" button in the editor toolbar. */
export function LayoutMenu() {
  const hiddenCount = useSettingsStore((s) => s.hiddenFields.length);
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 gap-1 px-2 text-xs"
            aria-label="Layout"
            title="Choose which fields to show"
          >
            <LayoutListIcon className="size-3.5" />
            Layout
            {hiddenCount > 0 && (
              <span className="text-muted-foreground">
                {ALL_LAYOUT_FIELD_IDS.length - hiddenCount}/{ALL_LAYOUT_FIELD_IDS.length}
              </span>
            )}
          </Button>
        }
      />
      <PopoverContent align="end" className="w-96">
        <LayoutChecklist onSaved={() => setOpen(false)} />
      </PopoverContent>
    </Popover>
  );
}
