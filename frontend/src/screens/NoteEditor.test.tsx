import { render, screen, fireEvent, act, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import Screen from "./NoteEditor";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Screen />
    </MemoryRouter>,
  );
}

describe("NoteEditor", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("[AC-024] shows every note's title and body in English only, with no other-language option", () => {
    renderScreen();

    const switcher = screen.getByLabelText(/^note$/i);
    fireEvent.change(switcher, { target: { value: "N-0405" } });

    expect(screen.getByLabelText(/title/i)).toHaveValue("Call — Meera, Fairweather Logistics");
    expect(screen.getByLabelText(/body/i).value).toContain("45 min, Tuesday 15:00.");

    // No other-language characters anywhere on the screen, and no language picker.
    expect(document.body.textContent ?? "").not.toMatch(/[一-鿿]/);
    expect(screen.queryByLabelText(/language/i)).not.toBeInTheDocument();
  });

  it("[AC-001] creates a new note containing exactly the title and plain-text body typed", () => {
    renderScreen();

    fireEvent.click(screen.getByRole("button", { name: /new note/i }));

    const title = screen.getByLabelText(/title/i);
    const body = screen.getByLabelText(/body/i);

    fireEvent.change(title, { target: { value: "Shopping list" } });
    fireEvent.change(body, { target: { value: "Milk\nEggs\nBread" } });

    expect(title).toHaveValue("Shopping list");
    expect(body).toHaveValue("Milk\nEggs\nBread");
  });

  it("[AC-002] offers no rich formatting, checklist, image or attachment options", () => {
    renderScreen();

    // Only plain inputs for title and body are present.
    expect(screen.getByLabelText(/title/i).tagName).toBe("INPUT");
    expect(screen.getByLabelText(/body/i).tagName).toBe("TEXTAREA");

    // No formatting controls of any kind.
    expect(screen.queryByRole("button", { name: /bold/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /italic/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /underline/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /checklist/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^image$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /attachment/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /attach/i })).not.toBeInTheDocument();
    expect(document.querySelector('input[type="file"]')).not.toBeInTheDocument();

    // The help text confirms plain text only.
    expect(
      screen.getByText(/plain text only — no formatting, checklists, images or attachments\./i),
    ).toBeInTheDocument();
  });

  it("[AC-004] opening an existing note and changing its title or body shows the updated title and body", () => {
    renderScreen();

    const title = screen.getByLabelText(/title/i);
    const body = screen.getByLabelText(/body/i);

    // An existing note is open by default (the editor opens the most recent note).
    expect(title).toHaveValue("Q4 board pack — talking points");

    fireEvent.change(title, { target: { value: "Q4 board pack — updated talking points" } });
    fireEvent.change(body, { target: { value: "Updated opening line.\n\nRest of the notes." } });

    expect(title).toHaveValue("Q4 board pack — updated talking points");
    expect(body).toHaveValue("Updated opening line.\n\nRest of the notes.");
  });

  it("[AC-002] body field accepts plain text only, with no markup applied", () => {
    renderScreen();

    fireEvent.click(screen.getByRole("button", { name: /new note/i }));

    const body = screen.getByLabelText(/body/i);
    fireEvent.change(body, { target: { value: "**bold** _not actually formatted_" } });

    // The literal characters are kept as plain text, nothing is rendered as markup.
    expect(body).toHaveValue("**bold** _not actually formatted_");
  });

  describe("[AC-005] reopening a previously edited note", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("shows the most recent saved version of the title and body", () => {
      renderScreen();

      const title = screen.getByLabelText(/title/i);
      const body = screen.getByLabelText(/body/i);

      fireEvent.change(title, { target: { value: "Renamed title" } });
      fireEvent.change(body, { target: { value: "Edited body content." } });

      // Let auto-save commit the change to storage.
      act(() => {
        vi.advanceTimersByTime(2000);
      });

      // Switch to a different note via the switcher.
      const switcher = screen.getByLabelText(/^note$/i);
      fireEvent.change(switcher, { target: { value: "N-0409" } });

      expect(title).toHaveValue("Sunday prep + groceries");

      // Reopen the edited note later: the saved version is shown, not a stale one.
      fireEvent.change(switcher, { target: { value: "N-0412" } });

      expect(screen.getByLabelText(/title/i)).toHaveValue("Renamed title");
      expect(screen.getByLabelText(/body/i)).toHaveValue("Edited body content.");
    });
  });

  it("[AC-009] removes the note once the deletion is confirmed", () => {
    renderScreen();

    expect(screen.getByLabelText(/title/i)).toHaveValue("Q4 board pack — talking points");

    fireEvent.click(screen.getByRole("button", { name: /delete note/i }));
    fireEvent.click(screen.getByRole("button", { name: /delete for good/i }));

    expect(screen.getByText(/Deleted “Q4 board pack — talking points”\./i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^note$/i)).not.toHaveTextContent(
      "Q4 board pack — talking points",
    );
  });

  it("[AC-010] keeps the note unchanged when the deletion is cancelled", () => {
    renderScreen();

    fireEvent.click(screen.getByRole("button", { name: /delete note/i }));
    fireEvent.click(screen.getByRole("button", { name: /keep note/i }));

    expect(screen.getByLabelText(/title/i)).toHaveValue("Q4 board pack — talking points");
    expect(screen.getByLabelText(/^note$/i)).toHaveTextContent("Q4 board pack — talking points");
  });

  it("[AC-011] does not bring the deleted note back after the app is reloaded", () => {
    renderScreen();

    fireEvent.click(screen.getByRole("button", { name: /delete note/i }));
    fireEvent.click(screen.getByRole("button", { name: /delete for good/i }));

    cleanup();
    renderScreen();

    expect(screen.getByLabelText(/^note$/i)).not.toHaveTextContent(
      "Q4 board pack — talking points",
    );
  });
});
