/**
 * Editor layout: which fields and sections show on the problem page.
 *
 * Hiding a field only hides it in the editor. Anything already written in it
 * stays saved in the database and comes back as soon as the field is ticked
 * again. The problem name is always shown because a problem can't be saved
 * without one.
 */

export type LayoutFieldId =
  // Details (top of the page)
  | "difficulty"
  | "topic"
  | "platform"
  | "patternCategory"
  | "url"
  | "folders"
  | "timestamps"
  | "tags"
  // Notes sections
  | "problemStatement"
  | "examples"
  | "bruteForce"
  | "pattern"
  | "thinking"
  | "mistakes"
  | "takeaways"
  | "code"
  // Complexity
  | "bruteForceTimeComplexity"
  | "bruteForceSpaceComplexity"
  | "timeComplexity"
  | "spaceComplexity";

export interface LayoutField {
  id: LayoutFieldId;
  label: string;
}

export interface LayoutGroup {
  title: string;
  fields: LayoutField[];
}

export const LAYOUT_GROUPS: LayoutGroup[] = [
  {
    title: "Details",
    fields: [
      { id: "difficulty", label: "Difficulty" },
      { id: "topic", label: "Topic" },
      { id: "platform", label: "Platform" },
      { id: "patternCategory", label: "Pattern Category" },
      { id: "url", label: "URL" },
      { id: "tags", label: "Tags" },
      { id: "folders", label: "Folders" },
      { id: "timestamps", label: "Created / Updated" },
    ],
  },
  {
    title: "Notes",
    fields: [
      { id: "problemStatement", label: "Problem Statement" },
      { id: "examples", label: "Examples" },
      { id: "bruteForce", label: "Brute Force" },
      { id: "pattern", label: "Pattern" },
      { id: "thinking", label: "Thinking" },
      { id: "mistakes", label: "Mistakes" },
      { id: "takeaways", label: "Takeaways" },
      { id: "code", label: "Code" },
    ],
  },
  {
    title: "Complexity",
    fields: [
      { id: "bruteForceTimeComplexity", label: "Brute Force Time" },
      { id: "bruteForceSpaceComplexity", label: "Brute Force Space" },
      { id: "timeComplexity", label: "Optimal Time" },
      { id: "spaceComplexity", label: "Optimal Space" },
    ],
  },
];

export const ALL_LAYOUT_FIELD_IDS: LayoutFieldId[] = LAYOUT_GROUPS.flatMap((g) =>
  g.fields.map((f) => f.id),
);

const KNOWN_IDS = new Set<string>(ALL_LAYOUT_FIELD_IDS);

/** Reads the stored hidden-field list, ignoring anything unknown or malformed. */
export function parseHiddenFields(raw: string | undefined): LayoutFieldId[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is LayoutFieldId => typeof id === "string" && KNOWN_IDS.has(id));
  } catch {
    return [];
  }
}
