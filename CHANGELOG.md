# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project aims to
follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

_Nothing yet._

## [0.5.1] — 2026-12-11

### Added

- **Layout: choose which fields you see.** A new **Layout** button sits in the
  editor's top bar, and the same list is in **Settings → Layout**. Untick anything
  you don't use (for example the four complexity boxes, Examples, Platform, Tags or
  the Created/Updated dates) and press **Save**, next to **Reset**. It disappears
  from every problem, including new ones, until you tick it again. Your layout is
  saved and stays after restarting the app. Closing the list without pressing
  Save leaves the layout as it was.
  - Each group (Details, Notes, Complexity) has **Hide all / Show all**, and
    **Reset** ticks everything again (press Save to keep it).
  - If every complexity box is unticked, the whole Complexity section goes away.
  - Hiding a field never deletes anything: notes already in it are kept and come
    back when you tick it again. The problem name always stays visible.

### Changed

- The **Settings** window now scrolls when it is taller than the app window.
- The README has screenshots of the app and up-to-date install commands.

## [0.5.0] — 2026-11-16

### Added

- **Export to PDF.** A new **Export** button (share icon) sits at the bottom of the
  sidebar above **Settings**, which is now pinned to the bottom like in VS Code.
  Export also opens with `Ctrl+Shift+E`, from the command palette, from a folder's
  **⋯** menu (or by right-clicking the folder), and from the editor's export menu.
  - Choose what to export: one problem, any problems you tick, a folder (with its
    subfolders), whatever your problem list's filters show, or everything.
  - Pick problems in a folder tree with checkboxes, search and filters
    (difficulty, topic, tag, favorites).
  - The file name is suggested for you (`Two-Sum.pdf`, `Arrays.pdf`,
    `Problem-Journal-All.pdf`), and the Windows **Save As** window lets you choose
    where it goes.
  - The PDF is A4 and light. It has only the fields you filled in, in the same order
    as the editor, with code last and colored like the editor. Long code lines wrap
    with a ↪ marker. Each problem starts on a new page, and every page has a header
    and a page number.
  - Exports with several problems get a title page and a contents page whose entries
    link to each problem, plus a bookmark for every problem.
  - Hindi and other Indian scripts print correctly using Windows' Nirmala UI font.
    Emoji are left out.
  - A progress bar shows how far along the export is, and it can be cancelled.
    When it's done, **Open PDF** and **Show in folder** are one click away. If
    a problem can't be exported, the rest still are and the PDF lists which ones
    were left out.
  - The PDF engine is built into the app: it works offline and uses half of your
    CPU cores so the app stays responsive. Only the letters a PDF actually uses are
    embedded, so files stay small.

### Changed

- CI now runs the Rust tests on Linux and Windows on every pull request.

### Removed

- The old **Print / Save as PDF** option, which relied on the print window.

## [0.4.1] — 2026-10-02

### Added

- **Full-screen code editor.** A new full-screen button sits to the left of the
  language dropdown in the **Code** section. It expands the editor to fill the whole
  window, so long solutions are as comfortable to write as in VS Code.
  - A **← Back to problem** arrow in the top-left corner returns to the problem page.
    `Esc` or the minimize button next to the dropdown do the same.
  - `Esc` still closes the editor's own pop-ups first (find, autocomplete), so it only
    leaves full screen when nothing else is open.
  - Your code, cursor position, scroll position and undo history are kept when you
    switch in and out, and the cursor goes straight back into the editor so you can
    keep typing.
  - The language can still be changed while in full screen.
- **More platforms.** Releases now include native builds for **Windows on ARM**
  (ARM64) and **Linux on ARM** (ARM64), plus an `.rpm` package for Fedora / RHEL /
  openSUSE, alongside the existing Windows x64, macOS (Apple Silicon and Intel) and
  Linux x64 builds.

### Changed

- The release workflow now checks that the git tag matches the version in
  `package.json`, `tauri.conf.json` and `Cargo.toml` before building anything, and can
  be run by hand from the **Actions** tab to produce test builds without publishing a
  release.

## [0.4.0] — 2026-10-01

### Added

- **Folders** — a file-explorer view (new Folders icon in the sidebar) for organizing
  problems. Name folders anything you like, nest them in subfolders, rename, move, and
  delete them.
  - Open a folder to see its subfolders and problems (difficulty, topic, last updated),
    with a breadcrumb path and a **←** back arrow (`Alt+←` / `Backspace`).
  - **Add Problems** picks any of your existing problems (searchable, multi-select); a
    problem can live in several folders at once. **New Problem** inside a folder files
    the new problem there automatically.
  - Per-problem actions: add to another folder, move to another folder, remove from this
    folder, move to trash.
  - Clicking a problem opens it full screen in the editor (autosave included); **←**
    returns to the folder.
  - Problems can only be added once at least one folder exists.
  - Deleting a folder also deletes its subfolders, but never the problems inside them.
  - The editor shows which folders a problem is in, with one-click add/remove.
- Duplicating a problem puts the copy in the same folders as the original.

## [0.3.0] — 2026-08-02

### Added

- **Problem Statement** — a free-form description field per problem, so the original
  prompt is captured alongside your notes.
- **Examples** — a reorderable list of example input/output cases, separate from the
  problem statement.
- **Brute Force** — a reorderable list capturing the naive approach, so you write it
  down before jumping to the optimized solution.
- **Complexity** — brute-force and optimal time/space complexity fields (with Big-O
  autocomplete: O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ), O(n!), O(√n)),
  so every entry records how the naive and optimized approaches actually compare.

All four are full-text searchable and included in Markdown/PDF/JSON export.

## [0.2.1] — 2026-07-27

### Fixed

- **The sort dropdown had no visible effect.** Choosing **Oldest first** left the
  timeline looking exactly the same as **Newest first**, so there was no way to read
  the journal forwards through time.

  _Cause:_ the query did order rows correctly, but `groupProblemsByDate` in
  `src/lib/dateGroups.ts` then bucketed them into date groups and emitted those groups
  in a hardcoded ladder — Today, Yesterday, This Week, This Month, then older months.
  That ladder is newest-first by construction, so it overrode whatever order the rows
  arrived in: only the contents *within* a group followed the chosen sort.

  _Fix:_ the grouping now takes the active sort. **Oldest first** puts the oldest month
  groups at the top and flips the relative labels below them; **Newest first** is
  unchanged. Groups also no longer keep a stale collapsed state when the sort changes,
  and the group at the top of the list is never collapsed by default.

- **Recently updated** grouped by the date a problem was *created*, so a problem
  written months ago and edited today sat far down the list under its original month.
  It now groups by the date it was last updated.

- **Name (A-Z)** was still split into date groups, which broke the alphabetical run
  across headers — a problem starting with "A" logged last month appeared below one
  starting with "Z" logged today. It now renders as a single flat list.

## [0.2.0] — 2026-07-26

### Added

- **Tags** — free-form, multi-value tags (e.g. companies like Google/Amazon) on each
  problem, shown in the timeline and editor, with autocomplete suggestions.
- **Tag filtering & search** — filter the timeline by tag, and full-text search now
  matches tags too.
- **Review mode** — resurfaces problems you logged 1 day, 1 week, and 1 month ago.
- **Statistics dashboard** — totals, favorites, difficulty/topic/tag breakdowns, and a
  logging streak.
- **Import** — import problems from an exported JSON file (complements Export).
- **Light theme** — System / Light / Dark, following the OS preference in System mode;
  the code editor matches.
- **Command palette** (`Ctrl+K`) — run actions, switch theme/zoom, and jump to any problem.
- **Autosave toggle** in Settings, plus an explicit **Save** button.

### Fixed

- **"New" opened the previous problem instead of a blank one.** Clicking **New**
  (or pressing `Ctrl+N`, or using the command palette) appeared to do nothing: the
  editor kept showing the problem you had just been editing, so there was no way to
  start a fresh entry without restarting the app.

  _Cause:_ the "reopen the problem you had open last time" logic in `src/App.tsx` was
  written as a reactive effect that watched `selectedId`, rather than as a one-time
  restore at startup. Starting a new problem sets `selectedId` to `null` (there's no
  saved row yet), which re-triggered that effect; it then compared the remembered
  `lastOpenedProblemId` against `null`, decided they differed, and re-selected the old
  problem — overwriting the blank draft milliseconds after it appeared.

  _Fix:_ the restore now runs at most once per app launch, gated on settings having
  finished loading, and it yields if a problem is already open — so whatever you choose
  during a session stays open. Your last problem is still reopened on the next launch.

- **Deleting the open problem brought it straight back.** Same root cause: moving a
  problem to trash clears the selection, which re-triggered the restore effect and
  reloaded the problem you had just deleted.
- Edits are no longer lost when saving while typing, switching problems, or closing the
  app (pending changes are flushed on close).
- Removed a duplicate favorite control and tightened alignment in the problem editor.
- Distinct empty states for "no problems yet" vs "no results for filters".
- Visible keyboard focus rings across interactive controls (accessibility).

## [0.1.0]

- Initial version: timeline, structured editor, Monaco code editor, full-text search,
  favorites/trash/duplication, export (Markdown/JSON/PDF), and backups.

[Unreleased]: https://github.com/daxpatel235/Problem-Journal/compare/v0.5.1...HEAD
[0.5.1]: https://github.com/daxpatel235/Problem-Journal/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/daxpatel235/Problem-Journal/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/daxpatel235/Problem-Journal/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/daxpatel235/Problem-Journal/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/daxpatel235/Problem-Journal/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/daxpatel235/Problem-Journal/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/daxpatel235/Problem-Journal/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/daxpatel235/Problem-Journal/releases/tag/v0.1.0
