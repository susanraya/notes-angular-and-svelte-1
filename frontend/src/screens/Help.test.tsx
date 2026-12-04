import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import Screen from "./Help";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Screen />
    </MemoryRouter>,
  );
}

describe("Help", () => {
  it("[AC-020] states up front that notes live only in this browser on this device", () => {
    renderScreen();

    expect(
      screen.getByText(/Your notes live only in this browser, on this device\./i),
    ).toBeInTheDocument();
  });

  it("[AC-020] states up front that clearing browser data removes notes for good", () => {
    renderScreen();

    expect(
      screen.getByText(/clearing your browser data will remove them for good/i),
    ).toBeInTheDocument();
  });

  it("[AC-020] explains in the storage section that notes are kept in this browser", () => {
    renderScreen();

    fireEvent.click(screen.getByRole("button", { name: /where notes live/i }));

    expect(
      screen.getByText(/Every note is written to this browser's own storage on this device\./i),
    ).toBeInTheDocument();
  });

  it("[AC-020] explains in the storage section that clearing browser data clears the notes too", () => {
    renderScreen();

    fireEvent.click(screen.getByRole("button", { name: /where notes live/i }));

    expect(
      screen.getByText(/anything that clears that storage also clears the notes/i),
    ).toBeInTheDocument();
  });
});
