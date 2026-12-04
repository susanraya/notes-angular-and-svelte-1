// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.

import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Input, Textarea, Label, Select, Table, THead, TBody, TR, TH, TD, Empty } = UI;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const CHAR_LIMIT = 2400;

const INITIAL_NOTES = [
  {
    id: "N-0412",
    title: "Q4 board pack — talking points",
    body: "Open with retention: 94% gross, up from 89% in Q3. Churned accounts were all under the 12-seat plan.\n\nThree asks for the board:\n1. Sign off the Pune office extension before the 19th — landlord wants an answer.\n2. Approve two support hires in January, not March.\n3. Agree we stop selling the legacy annual tier.\n\nDo not re-open the pricing debate. Varun has the model if anyone wants the detail; send it after, not during.\n\nClose on the renewal pipeline: 31 accounts up in Q1, 9 already verbally committed.",
    created_at: "2026-11-28T09:12:00",
    updated_at: "2026-12-04T08:41:00",
  },
  {
    id: "N-0409",
    title: "Sunday prep + groceries",
    body: "Market before 9, it gets impossible after.\n\ncoffee beans (the dark roast, not the blend)\nspinach, two bunches\npaneer 400g\ntomatoes\nrice — big bag this time\ndish soap\nbatteries, AA\n\nAlso: call the plumber about the kitchen tap. It has been dripping since Tuesday.",
    created_at: "2026-12-03T18:50:00",
    updated_at: "2026-12-03T19:05:00",
  },
  {
    id: "N-0405",
    title: "Call — Meera, Fairweather Logistics",
    body: "45 min,她 Tuesday 15:00.\n\nThey are running three warehouses on spreadsheets and one very tired Access database. Pain is not the data entry, it is reconciling counts between sites at month end.\n\nBudget exists but sits with the CFO, not with Meera. She asked for a one-pager she can forward — plain, no deck.\n\nNext: send the one-pager by Friday. Follow up on the 11th if nothing comes back.",
    created_at: "2026-12-02T15:22:00",
    updated_at: "2026-12-02T15:48:00",
  },
  {
    id: "N-0398",
    title: "Flat 7B — handover checklist",
    body: "Meter readings, photographed, both electric and water.\nTwo sets of keys plus the gate fob.\nGeyser service receipt is in the kitchen drawer.\nTell the society office the name change by the 1st.\nDeposit: ₹85,000, agreed return within 30 days of handover.",
    created_at: "2026-11-29T20:10:00",
    updated_at: "2026-11-30T11:48:00",
  },
  {
    id: "N-0391",
    title: "",
    body: "Idea: a plain-text journal where the only thing you can do is write. No tags, no folders, no formatting bar staring at you. Just the words and the date.\n\nThe discipline is the feature.",
    created_at: "2026-11-27T22:02:00",
    updated_at: "2026-11-27T22:14:00",
  },
  {
    id: "N-0387",
    title: "Reading list — winter",
    body: "The Shipping Man — Matthew McCleery\nSeeing Like a State (second attempt)\nA Fine Balance, reread\nAnything short between the long ones, or I stall by February.",
    created_at: "2026-11-25T07:30:00",
    updated_at: "2026-11-25T07:36:00",
  },
];

const NOTES_STORAGE_KEY = "note-editor-notes-v1";

function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Storage unavailable (private mode, quota, corrupt value): fall back to the seed notes.
  }
  return INITIAL_NOTES;
}

function fmtDate(iso) {
  if (!iso) return "—";
  const [d] = iso.split("T");
  const [y, m, day] = d.split("-");
  return day + " " + MONTHS[Number(m) - 1] + " " + y;
}

function fmtTime(iso) {
  if (!iso) return "—";
  const t = iso.split("T")[1] || "";
  return t.slice(0, 5);
}

function clockStamp() {
  const n = new Date();
  const p = (v) => String(v).padStart(2, "0");
  return p(n.getHours()) + ":" + p(n.getMinutes()) + ":" + p(n.getSeconds());
}

function isoStamp() {
  const n = new Date();
  const p = (v) => String(v).padStart(2, "0");
  return "2026-12-04T" + p(n.getHours()) + ":" + p(n.getMinutes()) + ":" + p(n.getSeconds());
}

function noteLabel(n) {
  if (n.title.trim()) return n.title.trim();
  const first = n.body.trim().split("\n")[0].trim();
  if (!first) return "Empty note";
  return first.length > 48 ? first.slice(0, 48) + "…" : first;
}

export default function Screen() {
  const navigate = useNavigate();
  const ink = brand.primaryColor;
  const accent = brand.accentColor;
  const neutral = brand.neutralColor;
  const bg = brand.backgroundColor;

  const [notes, setNotes] = React.useState(loadNotes);
  const initialOrdered = React.useMemo(
    () => [...notes].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const initialActive = initialOrdered[0] || null;
  const [activeId, setActiveId] = React.useState(initialActive ? initialActive.id : null);
  const [draft, setDraft] = React.useState({
    title: initialActive ? initialActive.title : "",
    body: initialActive ? initialActive.body : "",
  });
  const [saveState, setSaveState] = React.useState("idle");
  const [savedAt, setSavedAt] = React.useState(null);
  const [autosave, setAutosave] = React.useState(true);
  const [roomFreed, setRoomFreed] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const [flash, setFlash] = React.useState(null);
  const [nextId, setNextId] = React.useState(413);

  const titleRef = React.useRef(null);
  const deleteRef = React.useRef(null);
  const cancelRef = React.useRef(null);
  const confirmRef = React.useRef(null);

  const active = notes.find((n) => n.id === activeId) || null;
  const ordered = React.useMemo(
    () => [...notes].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1)),
    [notes],
  );

  React.useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Storage unavailable: the removal just won't persist across a reload.
    }
  }, [notes]);

  // debounce: typing -> saving
  React.useEffect(() => {
    if (saveState !== "dirty" || !activeId || !autosave) return undefined;
    const t = setTimeout(() => setSaveState("saving"), 700);
    return () => clearTimeout(t);
  }, [saveState, draft, activeId, autosave]);

  // saving -> committed to browser storage
  React.useEffect(() => {
    if (saveState !== "saving" || !activeId) return undefined;
    const t = setTimeout(() => {
      if (draft.body.length > CHAR_LIMIT && !roomFreed) {
        setSaveState("error");
        return;
      }
      const stamp = isoStamp();
      setNotes((prev) =>
        prev.map((n) =>
          n.id === activeId ? { ...n, title: draft.title, body: draft.body, updated_at: stamp } : n,
        ),
      );
      setSavedAt(clockStamp());
      setSaveState("saved");
    }, 420);
    return () => clearTimeout(t);
  }, [saveState, activeId, draft, roomFreed]);

  React.useEffect(() => {
    if (confirming && cancelRef.current) cancelRef.current.focus();
  }, [confirming]);

  const edit = (patch) => {
    setDraft((d) => ({ ...d, ...patch }));
    setSaveState("dirty");
  };

  const flushPending = () => {
    if ((saveState === "dirty" || saveState === "saving") && activeId) {
      const stamp = isoStamp();
      setNotes((prev) =>
        prev.map((n) =>
          n.id === activeId ? { ...n, title: draft.title, body: draft.body, updated_at: stamp } : n,
        ),
      );
    }
  };

  const openNote = (id) => {
    flushPending();
    const target = notes.find((n) => n.id === id);
    if (!target) return;
    setActiveId(id);
    setDraft({ title: target.title, body: target.body });
    setSaveState("idle");
    setSavedAt(null);
    setFlash(null);
  };

  const newNote = () => {
    flushPending();
    const id = "N-0" + nextId;
    setNextId((v) => v + 1);
    const stamp = isoStamp();
    const note = { id, title: "", body: "", created_at: stamp, updated_at: stamp };
    setNotes((prev) => [note, ...prev]);
    setActiveId(id);
    setDraft({ title: "", body: "" });
    setSaveState("idle");
    setSavedAt(null);
    setFlash(null);
    setTimeout(() => {
      if (titleRef.current) titleRef.current.focus();
    }, 20);
  };

  const confirmDelete = () => {
    if (!active) return;
    const removedLabel = noteLabel(active);
    const remaining = notes.filter((n) => n.id !== active.id);
    const next = [...remaining].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1))[0];
    setNotes(remaining);
    setConfirming(false);
    setFlash({ label: removedLabel });
    if (next) {
      setActiveId(next.id);
      setDraft({ title: next.title, body: next.body });
    } else {
      setActiveId(null);
      setDraft({ title: "", body: "" });
    }
    setSaveState("idle");
    setSavedAt(null);
  };

  const dialogKeys = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      setConfirming(false);
      if (deleteRef.current) deleteRef.current.focus();
    }
    if (e.key === "Tab") {
      const first = cancelRef.current;
      const last = confirmRef.current;
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const chars = draft.body.length;
  const words = draft.body.trim() ? draft.body.trim().split(/\s+/).length : 0;
  const meterPct = Math.min(100, Math.round((chars / CHAR_LIMIT) * 100));
  const overLimit = chars > CHAR_LIMIT && !roomFreed;

  let status = {
    word: "Up to date",
    detail: active ? "Last saved " + fmtTime(active.updated_at) : "",
    Icon: Icons.Check,
    tone: ink,
  };
  if (!autosave && (saveState === "dirty" || saveState === "saving")) {
    status = {
      word: "Not saved",
      detail: "Auto-save is off",
      Icon: Icons.AlertCircle,
      tone: accent,
    };
  } else if (saveState === "dirty") {
    status = { word: "Editing", detail: "Saves when you pause", Icon: Icons.Clock, tone: neutral };
  } else if (saveState === "saving") {
    status = {
      word: "Saving",
      detail: "Writing to this browser",
      Icon: Icons.Clock,
      tone: neutral,
    };
  } else if (saveState === "saved") {
    status = { word: "Saved", detail: savedAt || "", Icon: Icons.CheckCircle, tone: ink };
  } else if (saveState === "error") {
    status = {
      word: "Save failed",
      detail: "Browser storage full",
      Icon: Icons.AlertCircle,
      tone: accent,
    };
  } else if (!autosave) {
    status = {
      word: "Auto-save off",
      detail: "Use Save now",
      Icon: Icons.AlertCircle,
      tone: accent,
    };
  }

  const labelCls = "block text-[11px] font-bold uppercase tracking-[0.16em]";
  const frame = {
    borderColor: ink,
    borderWidth: 2,
    borderStyle: "solid",
    borderRadius: brand.radius,
  };

  const btnSolid = {
    backgroundColor: ink,
    color: bg,
    borderRadius: brand.radius,
    border: "2px solid " + ink,
  };
  const btnOutline = {
    backgroundColor: bg,
    color: ink,
    borderRadius: brand.radius,
    border: "2px solid " + ink,
  };
  const btnQuiet = {
    backgroundColor: "transparent",
    color: neutral,
    borderRadius: brand.radius,
    border: "2px solid transparent",
  };

  return (
    <div
      className="min-h-full px-4 py-6 sm:px-6 lg:px-8"
      style={{
        backgroundColor: bg,
        color: ink,
        fontFamily: brand.fontBody,
        ["--ob-accent"]: accent,
        ["--ob-ink"]: ink,
      }}
    >
      <style>{`
        .ob-focus:focus-visible{outline:2px solid var(--ob-accent);outline-offset:2px;}
        .ob-focus-in:focus-visible{outline:2px solid var(--ob-accent);outline-offset:-2px;}
        .ob-enter{animation:ob-enter .2s ease-out both;}
        @keyframes ob-enter{from{opacity:0;transform:translateY(-4px);}to{opacity:1;transform:none;}}
        .ob-blink{animation:ob-blink 1.1s ease-in-out infinite;}
        @keyframes ob-blink{0%,100%{opacity:1;}50%{opacity:.25;}}
        .ob-sheet{animation:ob-sheet .16s ease-out both;}
        @keyframes ob-sheet{from{opacity:0;transform:scale(.98);}to{opacity:1;transform:none;}}
        @media (prefers-reduced-motion: reduce){
          .ob-enter,.ob-blink,.ob-sheet{animation:none !important;}
        }
      `}</style>

      <div className="mx-auto max-w-[1180px]">
        {/* ── Header ───────────────────────────────────────────── */}
        <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: neutral }}
            >
              Notes · stored in this browser
            </p>
            <h1 className="mt-2 text-[32px] font-bold leading-none tracking-[-0.02em] sm:text-[38px]">
              Note editor
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() => {
                flushPending();
                navigate("notes");
              }}
              style={btnQuiet}
              className="ob-focus inline-flex h-11 items-center gap-2 px-3 text-[13px] font-semibold"
            >
              <Icons.ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All notes
            </Button>
            <Button
              onClick={() => navigate("help")}
              style={btnOutline}
              className="ob-focus inline-flex h-11 items-center gap-2 px-4 text-[13px] font-semibold"
            >
              <Icons.FileText className="h-4 w-4" aria-hidden="true" />
              Getting started
            </Button>
            <Button
              onClick={newNote}
              style={btnSolid}
              className="ob-focus inline-flex h-11 items-center gap-2 px-5 text-[13px] font-bold uppercase tracking-[0.1em]"
            >
              <Icons.Plus className="h-4 w-4" aria-hidden="true" />
              New note
            </Button>
          </div>
        </header>

        <div className="mt-5" style={{ height: 2, backgroundColor: ink }} />

        {/* ── Deletion confirmation strip ──────────────────────── */}
        {flash ? (
          <div
            role="status"
            className="ob-enter mt-5 flex items-start justify-between gap-4 px-4 py-3"
            style={{ ...frame }}
          >
            <p className="text-[13px] leading-snug">
              <span className="font-bold">Deleted “{flash.label}”.</span>{" "}
              <span style={{ color: neutral }}>
                It is gone from this browser and will not come back when you reload.
              </span>
            </p>
            <Button
              onClick={() => setFlash(null)}
              aria-label="Dismiss deletion message"
              style={btnQuiet}
              className="ob-focus -mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center"
            >
              <Icons.X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        ) : null}

        {/* ── Body ─────────────────────────────────────────────── */}
        {!active ? (
          <div className="mt-6" style={{ ...frame }}>
            <div className="px-6 py-10">
              <Empty
                title="No note open"
                description="You deleted the last note in this browser. Start a new one — the title is optional, the first line will stand in for it."
                action={
                  <Button
                    onClick={newNote}
                    style={btnSolid}
                    className="ob-focus inline-flex h-11 items-center gap-2 px-5 text-[13px] font-bold uppercase tracking-[0.1em]"
                  >
                    <Icons.Plus className="h-4 w-4" aria-hidden="true" />
                    Write a new note
                  </Button>
                }
              />
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            {/* Editor */}
            <section aria-labelledby="editor-heading" style={{ ...frame }}>
              <div
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2"
                style={{ borderBottom: "2px solid " + ink }}
              >
                <h2
                  id="editor-heading"
                  className="text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  Record {active.id} · plain text
                </h2>
                <p
                  className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: status.tone, fontVariantNumeric: "tabular-nums" }}
                  role="status"
                  aria-live="polite"
                >
                  <span
                    aria-hidden="true"
                    className={saveState === "saving" ? "ob-blink" : ""}
                    style={{
                      display: "inline-block",
                      width: 8,
                      height: 8,
                      backgroundColor: status.tone,
                    }}
                  />
                  <status.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {status.word}
                  {status.detail ? (
                    <span
                      className="font-medium normal-case tracking-normal"
                      style={{ color: neutral }}
                    >
                      {status.detail}
                    </span>
                  ) : null}
                </p>
              </div>

              {saveState === "error" ? (
                <div
                  className="ob-enter m-4 flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  style={{ border: "2px solid " + accent, borderRadius: brand.radius }}
                >
                  <div className="flex gap-3">
                    <Icons.AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0"
                      style={{ color: accent }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[13px] font-bold" style={{ color: accent }}>
                        Couldn’t save — this browser is out of room.
                      </p>
                      <p className="mt-1 text-[13px] leading-snug" style={{ color: neutral }}>
                        Every word you typed is still on screen. Delete an old note or clear space
                        in your browser, then retry.
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() => {
                      setRoomFreed(true);
                      setSaveState("saving");
                    }}
                    style={{ ...btnOutline, borderColor: accent, color: accent }}
                    className="ob-focus inline-flex h-10 shrink-0 items-center justify-center px-4 text-[13px] font-bold uppercase tracking-[0.1em]"
                  >
                    Retry save
                  </Button>
                </div>
              ) : null}

              {!autosave ? (
                <div
                  className="ob-enter m-4 flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  style={{ border: "2px solid " + neutral, borderRadius: brand.radius }}
                >
                  <p className="text-[13px] leading-snug">
                    <span className="font-bold">Auto-save is off.</span>{" "}
                    <span style={{ color: neutral }}>
                      Changes stay in this tab only until you save them to the browser.
                    </span>
                  </p>
                  <Button
                    onClick={() => setSaveState("saving")}
                    disabled={saveState !== "dirty"}
                    style={{
                      ...btnSolid,
                      opacity: saveState !== "dirty" ? 0.4 : 1,
                      cursor: saveState !== "dirty" ? "not-allowed" : "pointer",
                    }}
                    className="ob-focus inline-flex h-10 shrink-0 items-center justify-center px-4 text-[13px] font-bold uppercase tracking-[0.1em]"
                  >
                    Save now
                  </Button>
                </div>
              ) : null}

              <div className="px-4 pt-5 sm:px-6">
                <Label htmlFor="note-title" className={labelCls} style={{ color: neutral }}>
                  Title
                </Label>
                <Input
                  id="note-title"
                  ref={titleRef}
                  value={draft.title}
                  onChange={(e) => edit({ title: e.target.value })}
                  placeholder="Untitled note"
                  autoComplete="off"
                  spellCheck={true}
                  className="ob-focus-in mt-2 w-full border-0 bg-transparent px-0 text-[24px] font-bold tracking-[-0.015em] sm:text-[28px]"
                  style={{ borderRadius: 0, color: ink }}
                />
                <p className="mb-4 mt-2 text-[12px] leading-snug" style={{ color: neutral }}>
                  A title is optional. Leave it blank and the list shows the note’s first line
                  instead.
                </p>
              </div>

              <div style={{ height: 2, backgroundColor: ink }} />

              <div className="px-4 pb-4 pt-5 sm:px-6">
                <Label htmlFor="note-body" className={labelCls} style={{ color: neutral }}>
                  Body
                </Label>
                <Textarea
                  id="note-body"
                  value={draft.body}
                  onChange={(e) => edit({ body: e.target.value })}
                  placeholder="Start typing. Everything you write stays on this device."
                  spellCheck={true}
                  aria-describedby="body-help"
                  className="ob-focus-in mt-2 min-h-[260px] w-full resize-y border-0 bg-transparent px-0 text-[15px] leading-[1.6] sm:min-h-[380px]"
                  style={{ borderRadius: 0, color: ink }}
                />
                <p
                  id="body-help"
                  className="mt-2 text-[12px] leading-snug"
                  style={{ color: neutral }}
                >
                  Plain text only — no formatting, checklists, images or attachments.
                </p>
              </div>

              {/* Signature: the save ledger strip */}
              <div
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2"
                style={{ borderTop: "2px solid " + ink, fontVariantNumeric: "tabular-nums" }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: neutral }}
                  >
                    Size
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-28 sm:w-44"
                    style={{ border: "2px solid " + (overLimit ? accent : ink) }}
                  >
                    <span
                      className="block h-full transition-[width] duration-300 ease-out"
                      style={{ width: meterPct + "%", backgroundColor: overLimit ? accent : ink }}
                    />
                  </span>
                  <span
                    className="text-[12px] font-semibold"
                    style={{ color: overLimit ? accent : ink }}
                  >
                    {chars.toLocaleString("en-GB")} / {CHAR_LIMIT.toLocaleString("en-GB")}{" "}
                    characters
                  </span>
                </div>
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: neutral }}
                >
                  {saveState === "saved" && savedAt
                    ? "Written to browser at " + savedAt
                    : "Last write " +
                      fmtDate(active.updated_at) +
                      ", " +
                      fmtTime(active.updated_at)}
                </p>
              </div>
            </section>

            {/* Rail */}
            <div className="flex flex-col gap-6">
              <section aria-labelledby="open-heading" style={{ ...frame }}>
                <h2
                  id="open-heading"
                  className="px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ borderBottom: "2px solid " + ink }}
                >
                  Open another note
                </h2>
                <div className="px-4 py-4">
                  <Label htmlFor="note-switcher" className={labelCls} style={{ color: neutral }}>
                    Note
                  </Label>
                  <Select
                    id="note-switcher"
                    value={activeId}
                    onChange={(e) => openNote(e.target.value)}
                    className="ob-focus mt-2 h-11 w-full text-[13px]"
                    style={{ borderRadius: brand.radius, border: "2px solid " + ink, color: ink }}
                  >
                    {ordered.map((n) => (
                      <option key={n.id} value={n.id}>
                        {noteLabel(n)} — {fmtDate(n.updated_at)}
                      </option>
                    ))}
                  </Select>
                  <p className="mt-3 text-[12px] leading-snug" style={{ color: neutral }}>
                    {notes.length} {notes.length === 1 ? "note" : "notes"} in this browser. Unsaved
                    edits are written before you switch.
                  </p>
                </div>
              </section>

              <section aria-labelledby="record-heading" style={{ ...frame }}>
                <h2
                  id="record-heading"
                  className="px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ borderBottom: "2px solid " + ink }}
                >
                  Note record
                </h2>
                <Table
                  className="w-full text-[13px]"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  <THead>
                    <TR>
                      <TH
                        scope="col"
                        className="px-4 py-2 text-left text-[11px] font-bold uppercase tracking-[0.14em]"
                        style={{ color: neutral }}
                      >
                        Field
                      </TH>
                      <TH
                        scope="col"
                        className="px-4 py-2 text-right text-[11px] font-bold uppercase tracking-[0.14em]"
                        style={{ color: neutral }}
                      >
                        Value
                      </TH>
                    </TR>
                  </THead>
                  <TBody>
                    {[
                      ["id", active.id],
                      [
                        "created_at",
                        fmtDate(active.created_at) + ", " + fmtTime(active.created_at),
                      ],
                      [
                        "updated_at",
                        fmtDate(active.updated_at) + ", " + fmtTime(active.updated_at),
                      ],
                      ["words", words.toLocaleString("en-GB")],
                      ["characters", chars.toLocaleString("en-GB")],
                    ].map(([k, v]) => (
                      <TR key={k} style={{ borderTop: "1px solid rgba(17,17,17,0.14)" }}>
                        <TD className="px-4 py-2 font-semibold">{k}</TD>
                        <TD className="px-4 py-2 text-right" style={{ color: neutral }}>
                          {v}
                        </TD>
                      </TR>
                    ))}
                  </TBody>
                </Table>
              </section>

              <section aria-labelledby="storage-heading" style={{ ...frame }}>
                <h2
                  id="storage-heading"
                  className="px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ borderBottom: "2px solid " + ink }}
                >
                  Where this note lives
                </h2>
                <div className="px-4 py-4">
                  <p className="text-[13px] leading-[1.55]">
                    This note is kept in this browser, on this device. It is never sent to a server,
                    so it will not appear in another browser or on your phone — and clearing browser
                    data removes it.
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-[13px] font-semibold">Auto-save while typing</span>
                    <Button
                      onClick={() => setAutosave((v) => !v)}
                      aria-pressed={autosave}
                      style={autosave ? btnSolid : btnOutline}
                      className="ob-focus inline-flex h-10 items-center gap-2 px-3 text-[12px] font-bold uppercase tracking-[0.1em]"
                    >
                      {autosave ? (
                        <Icons.Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Icons.X className="h-4 w-4" aria-hidden="true" />
                      )}
                      {autosave ? "On" : "Off"}
                    </Button>
                  </div>

                  <Button
                    onClick={() => navigate("help")}
                    style={{ ...btnQuiet, color: ink }}
                    className="ob-focus mt-4 inline-flex h-10 items-center gap-1 px-0 text-[13px] font-semibold underline underline-offset-4"
                  >
                    Read how storage works
                    <Icons.ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </section>

              <section aria-labelledby="delete-heading" style={{ ...frame, borderColor: accent }}>
                <h2
                  id="delete-heading"
                  className="px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ borderBottom: "2px solid " + accent, color: accent }}
                >
                  Delete this note
                </h2>
                <div className="px-4 py-4">
                  <p className="text-[13px] leading-[1.55]" style={{ color: neutral }}>
                    Deleting removes “{noteLabel(active)}” from this browser for good. There is no
                    backup and no undo.
                  </p>
                  <Button
                    ref={deleteRef}
                    onClick={() => setConfirming(true)}
                    style={{ ...btnOutline, borderColor: accent, color: accent }}
                    className="ob-focus mt-4 inline-flex h-11 w-full items-center justify-center gap-2 px-4 text-[13px] font-bold uppercase tracking-[0.1em]"
                  >
                    <Icons.Trash className="h-4 w-4" aria-hidden="true" />
                    Delete note
                  </Button>
                </div>
              </section>
            </div>
          </div>
        )}
      </div>

      {/* ── Confirm dialog ────────────────────────────────────── */}
      {confirming && active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ backgroundColor: "rgba(17,17,17,0.55)" }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setConfirming(false);
              if (deleteRef.current) deleteRef.current.focus();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-desc"
            onKeyDown={dialogKeys}
            className="ob-sheet w-full max-w-[420px]"
            style={{
              backgroundColor: bg,
              border: "2px solid " + ink,
              borderRadius: brand.radius,
              boxShadow: "0 18px 40px rgba(17,17,17,0.28)",
            }}
          >
            <h2
              id="confirm-title"
              className="px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em]"
              style={{ borderBottom: "2px solid " + ink }}
            >
              Delete note {active.id}
            </h2>
            <div className="px-5 py-5">
              <p id="confirm-desc" className="text-[14px] leading-[1.55]">
                “{noteLabel(active)}” will be erased from this browser. Because notes are stored
                only on this device, there is nowhere to recover it from.
              </p>
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  ref={cancelRef}
                  onClick={() => {
                    setConfirming(false);
                    if (deleteRef.current) deleteRef.current.focus();
                  }}
                  style={btnOutline}
                  className="ob-focus inline-flex h-11 items-center justify-center px-5 text-[13px] font-bold uppercase tracking-[0.1em]"
                >
                  Keep note
                </Button>
                <Button
                  ref={confirmRef}
                  onClick={confirmDelete}
                  style={{
                    backgroundColor: accent,
                    color: bg,
                    border: "2px solid " + accent,
                    borderRadius: brand.radius,
                  }}
                  className="ob-focus inline-flex h-11 items-center justify-center gap-2 px-5 text-[13px] font-bold uppercase tracking-[0.1em]"
                >
                  <Icons.Trash className="h-4 w-4" aria-hidden="true" />
                  Delete for good
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
