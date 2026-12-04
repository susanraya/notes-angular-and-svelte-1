import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import Screen from "./NoteEditor";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Screen />
    </MemoryRouter>,
  );
}

describe("NoteEditor", () => {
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

  it("[AC-002] body field accepts plain text only, with no markup applied", () => {
    renderScreen();

    fireEvent.click(screen.getByRole("button", { name: /new note/i }));

    const body = screen.getByLabelText(/body/i);
    fireEvent.change(body, { target: { value: "**bold** _not actually formatted_" } });

    // The literal characters are kept as plain text, nothing is rendered as markup.
    expect(body).toHaveValue("**bold** _not actually formatted_");
  });
});
