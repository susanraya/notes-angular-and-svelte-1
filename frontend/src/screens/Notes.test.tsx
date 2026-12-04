import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import Screen from "./Notes";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Screen />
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
});
