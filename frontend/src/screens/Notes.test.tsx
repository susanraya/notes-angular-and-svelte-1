import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import Screen from "./Notes";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Screen />
    </MemoryRouter>,
  );
}

describe("Notes", () => {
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
});
