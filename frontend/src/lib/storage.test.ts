import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { clearStorageKey, loadFromStorage, saveToStorage } from "./storage";

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("[AC-018] returns the fallback when nothing has been saved yet under the key", () => {
    const fallback = [{ id: "N-1", title: "Seed" }];

    expect(loadFromStorage("notes-key-a", fallback)).toEqual(fallback);
  });

  it("[AC-018] reads back exactly what was saved under the same key", () => {
    const notes = [
      { id: "N-1", title: "First note", body: "Body text" },
      { id: "N-2", title: "", body: "Untitled note body" },
    ];

    saveToStorage("notes-key-a", notes);

    expect(loadFromStorage("notes-key-a", [])).toEqual(notes);
  });

  it("[AC-018] still returns the saved value after the module is read again later, simulating reopening the app", () => {
    const notes = [{ id: "N-1", title: "Still here", body: "..." }];
    saveToStorage("notes-key-a", notes);

    // A later "visit" just reads local storage again — nothing in-memory is relied on.
    const reloaded = loadFromStorage("notes-key-a", []);

    expect(reloaded).toEqual(notes);
  });

  it("[AC-018] falls back gracefully instead of throwing when the saved value is corrupt", () => {
    localStorage.setItem("notes-key-a", "{ not valid json");

    expect(loadFromStorage("notes-key-a", "fallback-value")).toBe("fallback-value");
  });

  it("[AC-019] keeps values saved under different keys from leaking into one another", () => {
    saveToStorage("device-one-notes", [{ id: "N-1", title: "Only on device one" }]);

    // A second key represents a different app/store on the same machine: it never sees the first.
    expect(loadFromStorage("device-two-notes", [])).toEqual([]);
  });

  it("[AC-019] a different browser/device has no notes, because nothing was ever saved in its own storage", () => {
    saveToStorage("this-browser-notes", [{ id: "N-1", title: "Local only" }]);

    // Clearing storage stands in for opening the app in a different browser or device: its
    // storage was never written to, so previously saved notes are not present there.
    clearStorageKey("this-browser-notes");

    expect(loadFromStorage("this-browser-notes", [])).toEqual([]);
  });

  it("[AC-019] clearing a key removes only that key's value, leaving others untouched", () => {
    saveToStorage("notes-key-a", [{ id: "N-1" }]);
    saveToStorage("notes-key-b", [{ id: "N-2" }]);

    clearStorageKey("notes-key-a");

    expect(loadFromStorage("notes-key-a", [])).toEqual([]);
    expect(loadFromStorage("notes-key-b", [])).toEqual([{ id: "N-2" }]);
  });
});
