import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import Screen from "./Notes";

const NOTES_STORAGE_KEY = "notes-list-v1";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Screen />
    </MemoryRouter>,
  );
}

function renderWithEditorRoute() {
  return render(
    <MemoryRouter initialEntries={["/notes"]}>
      <Routes>
        <Route path="/notes" element={<Screen />} />
        <Route path="/note-editor" element={<div>Note editor screen</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("Notes", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("[AC-003] displays a note saved with an empty title using its body text, not blocked from the list", () => {
    renderScreen();

    // N-0147 has an empty title and body text "Ring the dentist back about the 18th, before noon."
    // The list falls back to showing the body text (its first words) as the headline instead of
    // blocking the note from appearing.
    expect(
      screen.getByRole("button", { name: /ring the dentist back about the/i }),
    ).toBeInTheDocument();
  });

  it("[AC-003] marks a note with an empty title as untitled while still listing it", () => {
    renderScreen();

    const row = screen
      .getByRole("button", { name: /ring the dentist back about the/i })
      .closest("tr");
    expect(row).not.toBeNull();
    expect(row).toHaveTextContent("Untitled");
  });

  it("[AC-009] removes the note from the list once the deletion is confirmed", () => {
    renderScreen();

    const target = screen.getByRole("button", { name: /ring the dentist back about the/i });
    const checkbox = screen.getByRole("checkbox", {
      name: new RegExp(target.textContent ?? "", "i"),
    });
    fireEvent.click(checkbox);
    fireEvent.click(screen.getByRole("button", { name: /^delete$/i }));
    fireEvent.click(screen.getByRole("button", { name: /confirm delete/i }));

    expect(
      screen.queryByRole("button", { name: /ring the dentist back about the/i }),
    ).not.toBeInTheDocument();
  });

  it("[AC-010] keeps the note in the list when the deletion is cancelled", () => {
    renderScreen();

    const target = screen.getByRole("button", { name: /ring the dentist back about the/i });
    const checkbox = screen.getByRole("checkbox", {
      name: new RegExp(target.textContent ?? "", "i"),
    });
    fireEvent.click(checkbox);
    fireEvent.click(screen.getByRole("button", { name: /^delete$/i }));
    fireEvent.click(screen.getByRole("button", { name: /^keep$/i }));

    expect(
      screen.getByRole("button", { name: /ring the dentist back about the/i }),
    ).toBeInTheDocument();
  });

  it("[AC-011] does not bring the deleted note back after the app is reloaded", () => {
    renderScreen();

    const target = screen.getByRole("button", { name: /ring the dentist back about the/i });
    const checkbox = screen.getByRole("checkbox", {
      name: new RegExp(target.textContent ?? "", "i"),
    });
    fireEvent.click(checkbox);
    fireEvent.click(screen.getByRole("button", { name: /^delete$/i }));
    fireEvent.click(screen.getByRole("button", { name: /confirm delete/i }));

    cleanup();
    renderScreen();

    expect(
      screen.queryByRole("button", { name: /ring the dentist back about the/i }),
    ).not.toBeInTheDocument();
  });

  it("[AC-012] orders the notes with the most recently created or updated note at the top", () => {
    localStorage.setItem(
      NOTES_STORAGE_KEY,
      JSON.stringify([
        {
          id: "N-0001",
          title: "Oldest, updated most recently",
          body: "Oldest created note but edited most recently.",
          words: 7,
          created_at: "2026-01-01T08:00",
          updated_at: "2026-12-04T10:00",
        },
        {
          id: "N-0002",
          title: "Newest created, never edited",
          body: "Created most recently, never touched since.",
          words: 6,
          created_at: "2026-12-03T09:00",
          updated_at: "2026-12-03T09:00",
        },
        {
          id: "N-0003",
          title: "Middle note",
          body: "Created and updated between the other two.",
          words: 6,
          created_at: "2026-06-01T09:00",
          updated_at: "2026-06-02T09:00",
        },
      ]),
    );

    renderScreen();

    const rows = screen.getAllByRole("row").slice(1); // drop the header row
    const idsInOrder = rows.map((row) => (row as HTMLTableRowElement).cells[1].textContent);

    expect(idsInOrder).toEqual(["N-0001", "N-0002", "N-0003"]);
  });

  it("[AC-013] shows an empty state inviting the user to create their first note when there are none", () => {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify([]));

    renderScreen();

    expect(
      screen.getByText("No notes in this browser yet. Choose New note to write the first one."),
    ).toBeInTheDocument();
  });

  it("[AC-014] opens the selected note for viewing and editing", () => {
    renderWithEditorRoute();

    fireEvent.click(screen.getByRole("button", { name: /svelte editor spike/i }));

    expect(screen.getByText("Note editor screen")).toBeInTheDocument();
  });

  it("[AC-015] shows only the notes whose title or body contain the search text", () => {
    renderScreen();

    const search = screen.getByLabelText("Search notes");
    fireEvent.change(search, { target: { value: "chai" } });

    // "Mum's chai method" matches on title; every other note (title or body) is filtered out.
    expect(screen.getByRole("button", { name: /mum's chai method/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /svelte editor spike/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /reading list/i })).not.toBeInTheDocument();
  });

  it("[AC-015] matches on body text as well as title", () => {
    renderScreen();

    const search = screen.getByLabelText("Search notes");
    fireEvent.change(search, { target: { value: "dentist" } });

    expect(
      screen.getByRole("button", { name: /ring the dentist back about the/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("row")).toHaveLength(2); // header row + the one match
  });

  it("[AC-016] shows a clear no-results message when nothing matches the search", () => {
    renderScreen();

    const search = screen.getByLabelText("Search notes");
    fireEvent.change(search, { target: { value: "zzzznomatch" } });

    expect(
      screen.getByText("No note matches “zzzznomatch”. Clear the search to see all notes."),
    ).toBeInTheDocument();
  });

  it("[AC-017] shows the full notes list, newest first, again once the search is cleared", () => {
    renderScreen();

    const search = screen.getByLabelText("Search notes");
    fireEvent.change(search, { target: { value: "chai" } });
    expect(screen.getAllByRole("row")).toHaveLength(2); // header row + the one match

    fireEvent.change(search, { target: { value: "" } });

    const rows = screen.getAllByRole("row").slice(1); // drop the header row
    expect(rows).toHaveLength(9);
    // N-0148 has the most recent updated_at (2026-12-04T09:42) of the seed notes.
    expect((rows[0] as HTMLTableRowElement).cells[1].textContent).toEqual("N-0148");
  });
});
