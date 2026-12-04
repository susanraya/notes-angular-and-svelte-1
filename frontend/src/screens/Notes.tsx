// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Select, Switch } = UI;

const { Search } = Icons;

const PRODUCT = "notes angular and svelte 1";
const SCREEN = "Notes";
const mix = (colour, percent) => `color-mix(in srgb, ${colour} ${percent}%, transparent)`;

const TODAY = "2026-12-04";
const WEEK_START = "2026-11-30";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const ROWS = [
  {
    id: "N-0148",
    title: "Svelte editor spike",
    body: "Autosave fires 400 ms after the last keystroke.",
    words: 186,
    created_at: "2026-12-02T16:20",
    updated_at: "2026-12-04T09:42",
  },
  {
    id: "N-0147",
    title: "",
    body: "Ring the dentist back about the 18th, before noon.",
    words: 11,
    created_at: "2026-12-04T08:15",
    updated_at: "2026-12-04T08:15",
  },
  {
    id: "N-0146",
    title: "Groceries — Thursday",
    body: "Oat milk, rye bread, lemons, chilli oil, coriander.",
    words: 24,
    created_at: "2026-12-01T18:02",
    updated_at: "2026-12-03T19:05",
  },
  {
    id: "N-0145",
    title: "Flat 3B — landlord",
    body: "Back-room radiator bled 2 Dec; chase if still cold.",
    words: 63,
    created_at: "2026-11-28T18:40",
    updated_at: "2026-12-03T07:55",
  },
  {
    id: "N-0144",
    title: "Mum's chai method",
    body: "Ginger and cardamom in the water first, milk last.",
    words: 48,
    created_at: "2026-11-22T20:14",
    updated_at: "2026-12-02T21:10",
  },
  {
    id: "N-0143",
    title: "Interview questions — Dec 9",
    body: "Release cadence, on-call rota, design handoff.",
    words: 97,
    created_at: "2026-11-30T12:05",
    updated_at: "2026-12-01T13:30",
  },
  {
    id: "N-0142",
    title: "",
    body: "New rear bike light — Halfords on Mitchell Street.",
    words: 9,
    created_at: "2026-11-29T17:12",
    updated_at: "2026-11-29T17:12",
  },
  {
    id: "N-0141",
    title: "Reading list",
    body: "Le Guin, The Dispossessed. Then Priya's Perec essays.",
    words: 54,
    created_at: "2026-10-19T11:26",
    updated_at: "2026-11-26T22:48",
  },
  {
    id: "N-0140",
    title: "Trip — Kochi, January",
    body: "Backwaters two nights; keep the 14th for Fort Kochi.",
    words: 142,
    created_at: "2026-11-11T09:30",
    updated_at: "2026-11-20T08:02",
  },
];
const VIEWS = ["All", "Today", "This week", "Untitled"];

const NOTES_STORAGE_KEY = "notes-list-v1";

const loadNotes = () => {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Storage unavailable (private mode, quota, corrupt value): fall back to the seed rows.
  }
  return ROWS;
};

const day = (iso) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(8, 10)}`;
const stamp = (iso) => `${day(iso)}, ${iso.slice(11, 16)}`;
const headline = (n) => (n.title.trim() ? n.title : n.body.split(" ").slice(0, 6).join(" "));

export default function Screen() {
  const navigate = useNavigate();
  const [view, setView] = React.useState("All");
  const [query, setQuery] = React.useState("");
  const [picked, setPicked] = React.useState([]);
  const [notes, setNotes] = React.useState(loadNotes);
  const [confirming, setConfirming] = React.useState(false);
  const [flash, setFlash] = React.useState("");

  React.useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Storage unavailable: the removal just won't persist across a reload.
    }
  }, [notes]);
  const rule = `2px solid ${brand.primaryColor}`;
  const hair = `1px solid ${mix(brand.primaryColor, 16)}`;
  const inView = (r) =>
    view === "All" ||
    (view === "Today" && r.updated_at.slice(0, 10) === TODAY) ||
    (view === "This week" && r.updated_at.slice(0, 10) >= WEEK_START) ||
    (view === "Untitled" && !r.title.trim());
  const rows = notes
    .filter(
      (r) =>
        inView(r) && `${r.id} ${r.title} ${r.body}`.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1));
  const toggle = (id) => {
    setFlash("");
    setConfirming(false);
    setPicked(picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id]);
  };
  const removePicked = () => {
    const count = picked.length;
    setNotes(notes.filter((n) => !picked.includes(n.id)));
    setPicked([]);
    setConfirming(false);
    setFlash(count === 1 ? "1 note deleted" : `${count} notes deleted`);
  };

  return (
    <div className="bg-white" style={{ color: brand.primaryColor, fontFamily: brand.fontBody }}>
      <div className="flex items-end justify-between pb-4" style={{ borderBottom: rule }}>
        <div>
          <p
            className="text-[11px] font-bold uppercase tracking-[0.18em]"
            style={{ color: brand.neutralColor }}
          >
            {PRODUCT}
          </p>
          <h1
            className="mt-1 text-3xl font-bold tracking-tight"
            style={{ fontFamily: brand.fontHeading }}
          >
            {SCREEN}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate("note-editor")}
          className="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] text-white"
          style={{ backgroundColor: brand.primaryColor, borderRadius: brand.radius }}
        >
          + New note
        </button>
      </div>

      <div className="flex items-center gap-4 py-4">
        <div
          role="group"
          aria-label="View"
          className="flex"
          style={{ border: rule, borderRadius: brand.radius }}
        >
          {VIEWS.map((v, i) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => {
                setFlash("");
                setView(v);
              }}
              className="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em]"
              style={{
                borderLeft: i ? rule : "none",
                backgroundColor: view === v ? brand.primaryColor : "#fff",
                color: view === v ? "#fff" : brand.primaryColor,
              }}
            >
              {v}
            </button>
          ))}
        </div>
        <label htmlFor="corp-search" className="sr-only">
          Search notes
        </label>
        <input
          id="corp-search"
          value={query}
          onChange={(e) => {
            setFlash("");
            setQuery(e.target.value);
          }}
          placeholder="Search title or note text"
          className="h-9 w-72 bg-white px-3 text-sm outline-none"
          style={{ border: rule, borderRadius: brand.radius }}
        />
        <p aria-live="polite" className="ml-auto text-xs font-semibold tabular-nums">
          {flash || (picked.length ? `${picked.length} selected` : `${rows.length} notes`)}
        </p>
        <button
          type="button"
          disabled={!picked.length}
          onClick={() => (confirming ? removePicked() : setConfirming(true))}
          className="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em] disabled:opacity-30"
          style={{
            border: confirming ? `2px solid ${brand.accentColor}` : rule,
            color: confirming ? brand.accentColor : undefined,
            borderRadius: brand.radius,
          }}
        >
          {confirming ? `Confirm delete (${picked.length})` : "Delete"}
        </button>
        {confirming ? (
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="h-9 px-4 text-xs font-bold uppercase tracking-[0.14em]"
            style={{ border: rule, borderRadius: brand.radius }}
          >
            Keep
          </button>
        ) : null}
      </div>

      <table className="w-full text-[13px]" style={{ borderTop: rule }}>
        <thead>
          <tr
            className="text-left text-[11px] uppercase tracking-[0.14em]"
            style={{ borderBottom: rule, color: brand.neutralColor }}
          >
            <th scope="col" className="w-8 py-2">
              <span className="sr-only">Select</span>
            </th>
            <th scope="col" className="py-2 font-bold">
              ID
            </th>
            <th scope="col" className="py-2 font-bold">
              Title
            </th>
            <th scope="col" className="py-2 font-bold">
              Text
            </th>
            <th scope="col" className="py-2 font-bold">
              Title state
            </th>
            <th scope="col" className="py-2 font-bold">
              Words
            </th>
            <th scope="col" className="py-2 font-bold">
              Created
            </th>
            <th scope="col" className="py-2 text-right font-bold">
              Updated
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.id}
              className="hover:bg-black/[0.03]"
              style={{
                borderBottom: hair,
                backgroundColor: picked.includes(r.id) ? mix(brand.primaryColor, 6) : undefined,
              }}
            >
              <td className="py-2">
                <input
                  type="checkbox"
                  aria-label={`Select ${headline(r)}`}
                  checked={picked.includes(r.id)}
                  onChange={() => toggle(r.id)}
                  style={{ accentColor: brand.primaryColor }}
                />
              </td>
              <td className="py-2 tabular-nums" style={{ color: brand.neutralColor }}>
                {r.id}
              </td>
              <td className="py-2 font-semibold">
                <button
                  type="button"
                  onClick={() => navigate("note-editor")}
                  className="text-left font-semibold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ outlineColor: brand.accentColor }}
                >
                  {headline(r)}
                </button>
              </td>
              <td className="py-2">{r.body}</td>
              <td
                className="py-2 text-[11px] font-bold uppercase tracking-wider"
                style={{ color: r.title.trim() ? undefined : brand.accentColor }}
              >
                {r.title.trim() ? "Titled" : "Untitled"}
              </td>
              <td className="py-2 tabular-nums">{r.words}</td>
              <td className="py-2 tabular-nums">{day(r.created_at)}</td>
              <td className="py-2 text-right font-semibold tabular-nums">{stamp(r.updated_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 ? (
        <p className="py-10 text-center text-sm font-semibold" style={{ borderBottom: hair }}>
          {notes.length === 0
            ? "No notes in this browser yet. Choose New note to write the first one."
            : query
              ? `No note matches “${query}”. Clear the search to see all notes.`
              : `No notes in the ${view} view. Switch to All to see every note.`}
        </p>
      ) : null}
      <div className="flex items-center justify-between pt-3 text-xs font-semibold tabular-nums">
        <span>Page 1 of 1 — {notes.length} notes kept in this browser on this device only</span>
        <span className="flex gap-2">
          <button
            type="button"
            className="h-8 px-3 font-bold uppercase"
            style={{ border: rule, borderRadius: brand.radius }}
            aria-label="Previous page"
          >
            Prev
          </button>
          <button
            type="button"
            className="h-8 px-3 font-bold uppercase"
            style={{ border: rule, borderRadius: brand.radius }}
            aria-label="Next page"
          >
            Next
          </button>
        </span>
      </div>
    </div>
  );
}
