// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Input, Label, Select, Table, THead, TBody, TR, TH, TD, Stat, Empty } = UI;

const { Plus, Search, Check, X, ChevronRight, Clock, Edit, AlertCircle, CheckCircle } = Icons;

const DOC = {
  code: "DOC-NOTES-001",
  revision: "1.0",
  updated: "28 Nov 2026",
  language: "English (en)",
};

const DEVICE = {
  notes: "24",
  bytes: "41 KB",
  quota: "5 MB",
  lastWrite: "4 Dec 2026, 09:42",
};

const SECTIONS = [
  {
    key: "create",
    num: "1",
    label: "Create & edit",
    title: "Create and edit a note",
    intro: "Notes are plain text: a title and a body. Nothing else to configure.",
  },
  {
    key: "delete",
    num: "2",
    label: "Delete a note",
    title: "Delete a note",
    intro: "Deleting always asks first, and it is final.",
  },
  {
    key: "find",
    num: "3",
    label: "List & search",
    title: "List and search your notes",
    intro: "One list, newest first, and one search box that reads your own words.",
  },
  {
    key: "storage",
    num: "4",
    label: "Where notes live",
    title: "Where your notes live",
    intro:
      "Your notes are written to this browser on this device. There is no account and no server copy.",
  },
  {
    key: "privacy",
    num: "5",
    label: "Privacy & tracking",
    title: "Privacy and tracking",
    intro: "No analytics, no third-party scripts, no note content leaving the device.",
  },
  {
    key: "language",
    num: "6",
    label: "Language",
    title: "Language",
    intro: "This version ships in English only.",
  },
];

const TOPICS = [
  {
    ref: "1.1",
    section: "create",
    title: "Create a note",
    body: "Open Notes and press New note. The editor opens with the cursor in the title field. Type a title, press Tab, and write the body. The note exists from the first character you type — there is nothing to click to make it real.",
    steps: [
      "Open Notes from the sidebar.",
      "Press New note.",
      "Type a title, then Tab into the body.",
      "Leave the editor whenever you like.",
    ],
  },
  {
    ref: "1.2",
    section: "create",
    title: "Plain text only",
    body: "The body accepts plain text. There is no bold, italic, heading, checklist, image or attachment in this version, so there is no formatting toolbar to look for. Pasted rich text is kept as its plain characters.",
  },
  {
    ref: "1.3",
    section: "create",
    title: "A title is optional",
    body: "Leave the title blank and the note still saves. In the notes list it is shown using the first line of its body instead, so a quick thought typed straight into the body is never blocked or lost.",
  },
  {
    ref: "1.4",
    section: "create",
    title: "Edit an existing note",
    body: "Select any row in the notes list to open it. Change the title, the body, or both. The list keeps the latest saved version, so reopening a note always shows exactly what you last typed.",
  },
  {
    ref: "1.5",
    section: "create",
    title: "Auto-save: there is no Save button",
    body: "About a second after you stop typing, the editor writes the note to this browser. The status line under the title reads Saving… while the write is in flight and then Saved 09:42 with the time of the write, so you can confirm your work is stored before you navigate away.",
  },
  {
    ref: "2.1",
    section: "delete",
    title: "Delete a note you no longer need",
    body: "Open the note and press Delete. A confirmation asks you to approve it. Choose Delete note to remove it from the list, or Keep note to cancel — cancelling leaves the note exactly as it was, with its title, body and times untouched.",
    steps: [
      "Open the note from the list.",
      "Press Delete in the editor.",
      "Confirm with Delete note, or cancel with Keep note.",
    ],
  },
  {
    ref: "2.2",
    section: "delete",
    title: "Deletion is permanent",
    body: "There is no bin and no undo. Once you confirm, the note is removed from this browser's storage, and it stays gone after you reload or reopen the app. This version offers no backup or export, so copy anything you want to keep elsewhere before you delete it.",
  },
  {
    ref: "3.1",
    section: "find",
    title: "The list is ordered newest first",
    body: "Notes sit in one flat list sorted by their last change, newest at the top. Editing an old note updates its time and moves it back to the top, so the note you touched most recently is always the first one you see. There are no folders, tags or pinned notes in this version.",
  },
  {
    ref: "3.2",
    section: "find",
    title: "Search your own words",
    body: "Type in the search box above the notes list. The list narrows to notes whose title or body contains what you typed, matching as you go and ignoring upper and lower case. If nothing matches, the list says so rather than going blank.",
  },
  {
    ref: "3.3",
    section: "find",
    title: "Clear a search",
    body: "Press the clear button in the search box, or delete the text yourself. The full list returns immediately, still ordered newest first.",
  },
  {
    ref: "3.4",
    section: "find",
    title: "Your first visit",
    body: "With no notes yet, the list shows a short invitation to write your first one instead of an empty page. Creating that note replaces it with the ordinary list.",
  },
  {
    ref: "4.1",
    section: "storage",
    title: "Notes are kept in this browser",
    body: "Every note is written to this browser's own storage on this device. Nothing is uploaded, and there is no account to sign in to. Close the browser, restart the machine, come back next week — your notes are still here in this same browser.",
  },
  {
    ref: "4.2",
    section: "storage",
    title: "Clearing browser data removes your notes",
    body: "Because the notes live in browser storage, anything that clears that storage also clears the notes: clearing site data or cookies for this site, a privacy cleaner, or some uninstall routines. Private or incognito windows discard their storage when the window closes. There is no backup, export or recovery in this version.",
  },
  {
    ref: "4.3",
    section: "storage",
    title: "Nothing is synced to another device",
    body: "Open this app in a different browser, on a second computer or on your phone and you will see an empty notes list — not an error. Each browser keeps its own separate set of notes, and they are never merged or copied between devices.",
  },
  {
    ref: "5.1",
    section: "privacy",
    title: "No analytics, no third-party tracking",
    body: "The app loads no analytics script, no tag manager, no advertising pixel and no third-party font or widget. Creating, editing, deleting and searching notes all happen in this browser, so those actions produce no network requests at all. You can confirm it in your browser's network panel.",
  },
  {
    ref: "5.2",
    section: "privacy",
    title: "The only request the app makes",
    body: "One request exists: GET /health, a plain check that the app files are current. It carries no note content, no identifier and no search text. Run it yourself from the connection check below and watch the network panel while it goes.",
  },
  {
    ref: "5.3",
    section: "privacy",
    title: "No personal data is collected",
    body: "No personal data is collected or transmitted to a server by this version, because note content never leaves your device. On that basis the DPDP Act's consent and notice, data-residency and breach-notification duties have minimal applicability here. That holds only while the app stays server-free — adding sync or a server-side feature would change it.",
  },
  {
    ref: "6.1",
    section: "language",
    title: "English only in this version",
    body: "Every label, button, message and help page is written in English. There is no language picker, and no other language is offered in this version. Your note content, of course, can be in any language you can type.",
  },
];

const QUICK_REF = [
  {
    ref: "1.1",
    section: "create",
    task: "Create a note",
    where: "Notes → New note",
    result: "Empty note opens, ready to type",
  },
  {
    ref: "1.5",
    section: "create",
    task: "Save your work",
    where: "Anywhere in the editor",
    result: "Writes itself about 1s after you stop typing",
  },
  {
    ref: "2.1",
    section: "delete",
    task: "Delete a note",
    where: "Editor → Delete",
    result: "Confirms first, then removes it for good",
  },
  {
    ref: "3.1",
    section: "find",
    task: "Find a recent note",
    where: "Top of the notes list",
    result: "Newest change sits first",
  },
  {
    ref: "3.2",
    section: "find",
    task: "Search by text",
    where: "Search box above the list",
    result: "Matches title and body as you type",
  },
  {
    ref: "4.1",
    section: "storage",
    task: "Keep notes between visits",
    where: "Nothing to set up",
    result: "Stored in this browser on this device",
  },
];

const SECTION_LABEL = SECTIONS.reduce(function (acc, s) {
  acc[s.key] = s.label;
  return acc;
}, {});

const highlight = function (text, query, accent) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = String(text).split(new RegExp("(" + escaped + ")", "ig"));
  return parts.map(function (part, i) {
    if (part.toLowerCase() === q.toLowerCase() && part.length > 0) {
      return (
        <mark key={i} style={{ backgroundColor: "transparent", color: accent, fontWeight: 700 }}>
          {part}
        </mark>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
};

export default function Screen() {
  const navigate = useNavigate();
  const ink = brand.primaryColor;
  const muted = brand.neutralColor;
  const accent = brand.accentColor;
  const hairline = "rgba(17,17,17,0.14)";

  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState("create");
  const [check, setCheck] = React.useState({ status: "idle", attempt: 0, at: null, ms: null });
  const searchRef = React.useRef(null);

  React.useEffect(
    function () {
      if (check.status !== "checking") return undefined;
      const id = setTimeout(function () {
        setCheck(function (c) {
          const ok = c.attempt % 2 === 1;
          return ok
            ? { status: "ok", attempt: c.attempt, at: "4 Dec 2026, 09:51", ms: "41" }
            : { status: "error", attempt: c.attempt, at: "4 Dec 2026, 09:53", ms: null };
        });
      }, 900);
      return function () {
        clearTimeout(id);
      };
    },
    [check.status, check.attempt],
  );

  const searching = query.trim().length > 0;
  const q = query.trim().toLowerCase();
  const results = searching
    ? TOPICS.filter(function (t) {
        const hay = (
          t.title +
          " " +
          t.body +
          " " +
          (t.steps || []).join(" ") +
          " " +
          SECTION_LABEL[t.section]
        ).toLowerCase();
        return hay.indexOf(q) !== -1;
      })
    : [];

  const activeSection = SECTIONS.filter(function (s) {
    return s.key === active;
  })[0];
  const activeTopics = TOPICS.filter(function (t) {
    return t.section === active;
  });

  function goToSection(key) {
    setQuery("");
    setActive(key);
  }

  const labelStyle = { color: muted, letterSpacing: "0.18em" };

  const navButton = function (s) {
    const isActive = !searching && s.key === active;
    return (
      <li key={s.key}>
        <button
          type="button"
          onClick={function () {
            goToSection(s.key);
          }}
          aria-current={isActive ? "true" : undefined}
          className="obs-focus flex w-full items-center gap-3 px-3 py-3 text-left text-[13px] transition-colors duration-150"
          style={{
            borderLeft: "2px solid " + (isActive ? accent : "transparent"),
            backgroundColor: isActive ? "rgba(17,17,17,0.05)" : "transparent",
            color: isActive ? ink : muted,
            fontWeight: isActive ? 700 : 400,
          }}
        >
          <span className="tabular-nums text-[12px]" style={{ color: isActive ? accent : muted }}>
            {s.num}
          </span>
          <span>{s.label}</span>
        </button>
      </li>
    );
  };

  const topicBlock = function (t, showSection) {
    return (
      <article
        key={t.ref}
        className="obs-rise grid grid-cols-[44px_1fr] gap-x-4 py-5"
        style={{ borderTop: "1px solid " + hairline }}
      >
        <span className="tabular-nums pt-[2px] text-[12px]" style={{ color: muted }}>
          §{t.ref}
        </span>
        <div>
          {showSection ? (
            <p className="mb-1 text-[10px] uppercase" style={labelStyle}>
              {SECTION_LABEL[t.section]}
            </p>
          ) : null}
          <h3 className="text-[15px] font-bold tracking-[-0.01em]" style={{ color: ink }}>
            {highlight(t.title, query, accent)}
          </h3>
          <p className="mt-2 max-w-[68ch] text-[14px] leading-[1.6]" style={{ color: "#2a2a2a" }}>
            {highlight(t.body, query, accent)}
          </p>
          {t.steps ? (
            <ol
              className="mt-3 max-w-[60ch] space-y-1 text-[13px] leading-[1.6]"
              style={{ color: muted }}
            >
              {t.steps.map(function (step, i) {
                return (
                  <li key={i} className="grid grid-cols-[22px_1fr]">
                    <span className="tabular-nums" style={{ color: accent }}>
                      {i + 1}.
                    </span>
                    <span>{highlight(step, query, accent)}</span>
                  </li>
                );
              })}
            </ol>
          ) : null}
        </div>
      </article>
    );
  };

  return (
    <div style={{ backgroundColor: brand.backgroundColor, color: ink, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes obsRise { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        .obs-rise { animation: obsRise .22s ease-out both; }
        @keyframes obsBlink { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
        .obs-blink { animation: obsBlink 1s ease-in-out infinite; }
        .obs-focus:focus-visible { outline: 2px solid ${accent}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .obs-rise, .obs-blink { animation: none !important; } }
      `}</style>

      <div className="mx-auto w-full max-w-[1120px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header>
          <p className="text-[10px] uppercase tabular-nums" style={labelStyle}>
            Help · {DOC.code} · Rev {DOC.revision} · {DOC.language}
          </p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <h1
                className="text-[32px] font-bold leading-[1.08] tracking-[-0.025em] md:text-[38px]"
                style={{ color: ink }}
              >
                Getting started with Notes
              </h1>
              <p
                className="mt-3 max-w-[64ch] text-[14px] leading-[1.6]"
                style={{ color: "#2a2a2a" }}
              >
                Six short sections: writing a note, deleting one, finding it again, and exactly
                where your notes are kept. Everything here happens inside this browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                onClick={function () {
                  navigate("notes");
                }}
                className="obs-focus h-11 rounded-none px-5 text-[13px] font-bold tracking-[0.02em]"
                style={{
                  backgroundColor: ink,
                  color: brand.backgroundColor,
                  borderRadius: brand.radius,
                }}
              >
                Go to my notes
                <ChevronRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                onClick={function () {
                  navigate("note-editor");
                }}
                className="obs-focus h-11 rounded-none bg-transparent px-5 text-[13px] font-bold tracking-[0.02em]"
                style={{ border: "2px solid " + ink, color: ink, borderRadius: brand.radius }}
              >
                <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
                New note
              </Button>
            </div>
          </div>

          <div
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 py-3"
            style={{ borderTop: "2px solid " + ink, borderBottom: "1px solid " + hairline }}
          >
            <span className="flex items-center gap-2 text-[12px]" style={{ color: muted }}>
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">Help text last updated {DOC.updated}</span>
            </span>
            <span className="flex items-center gap-2 text-[12px]" style={{ color: muted }}>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Bundled with the app — readable offline
            </span>
          </div>
        </header>

        <div
          className="mt-6 flex items-start gap-3 px-4 py-3"
          style={{ border: "2px solid " + accent, borderRadius: brand.radius }}
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
            style={{ color: accent }}
          />
          <p className="text-[13px] leading-[1.55]" style={{ color: ink }}>
            Your notes live only in this browser, on this device. They are never sent to a server or
            synced anywhere else, and clearing your browser data will remove them for good.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[216px_1fr] lg:gap-12">
          {/* Contents */}
          <nav aria-label="Help contents" className="lg:sticky lg:top-6 lg:self-start">
            <h2 className="px-3 pb-2 text-[10px] uppercase" style={labelStyle}>
              Contents
            </h2>
            <ul
              style={{ borderTop: "1px solid " + hairline, borderBottom: "1px solid " + hairline }}
            >
              {SECTIONS.map(navButton)}
            </ul>
            <p
              className="mt-4 max-w-[30ch] px-3 text-[12px] leading-[1.6]"
              style={{ color: muted }}
            >
              Nothing in this app needs an account, a licence key or a setup step.
            </p>
          </nav>

          {/* Main */}
          <main>
            {/* Search */}
            <div className="pb-6">
              <Label
                htmlFor="help-search"
                className="block text-[10px] uppercase"
                style={labelStyle}
              >
                Search this help
              </Label>
              <div
                className="mt-2 flex items-center gap-2 px-3"
                style={{ border: "2px solid " + ink, borderRadius: brand.radius }}
              >
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" style={{ color: muted }} />
                <Input
                  id="help-search"
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={function (e) {
                    setQuery(e.target.value);
                  }}
                  placeholder="auto-save, delete, storage…"
                  className="h-11 flex-1 border-0 bg-transparent px-0 text-[14px] shadow-none focus-visible:ring-0"
                  style={{ color: ink }}
                />
                {searching ? (
                  <button
                    type="button"
                    aria-label="Clear the help search"
                    onClick={function () {
                      setQuery("");
                      if (searchRef.current) searchRef.current.focus();
                    }}
                    className="obs-focus flex h-8 w-8 items-center justify-center"
                    style={{ color: ink }}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
              <p
                aria-live="polite"
                className="mt-2 text-[12px] tabular-nums"
                style={{ color: muted }}
              >
                {searching
                  ? results.length + " of " + TOPICS.length + " topics match “" + query.trim() + "”"
                  : TOPICS.length +
                    " topics, grouped into 6 sections. This searches the help text, not your notes."}
              </p>
            </div>

            {searching ? (
              results.length === 0 ? (
                <div className="py-6" style={{ borderTop: "2px solid " + ink }}>
                  <Empty
                    title={"Nothing in the help covers “" + query.trim() + "”"}
                    description="This guide covers writing, deleting, listing, searching, storage and privacy — that is all the app does in this version. Try “auto-save”, “delete” or “browser”, or search your own notes from the notes list."
                    action={
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <Button
                          type="button"
                          onClick={function () {
                            setQuery("");
                            if (searchRef.current) searchRef.current.focus();
                          }}
                          className="obs-focus h-10 rounded-none px-4 text-[13px] font-bold"
                          style={{
                            backgroundColor: ink,
                            color: brand.backgroundColor,
                            borderRadius: brand.radius,
                          }}
                        >
                          Clear search
                        </Button>
                        <Button
                          type="button"
                          onClick={function () {
                            navigate("notes");
                          }}
                          className="obs-focus h-10 rounded-none bg-transparent px-4 text-[13px] font-bold"
                          style={{
                            border: "2px solid " + ink,
                            color: ink,
                            borderRadius: brand.radius,
                          }}
                        >
                          Search my notes instead
                        </Button>
                      </div>
                    }
                  />
                </div>
              ) : (
                <section aria-label="Search results" style={{ borderTop: "2px solid " + ink }}>
                  {results.map(function (t) {
                    return topicBlock(t, true);
                  })}
                </section>
              )
            ) : (
              <React.Fragment>
                {/* Quick reference table */}
                <section aria-labelledby="at-a-glance" className="pb-10">
                  <h2
                    id="at-a-glance"
                    className="text-[22px] font-bold tracking-[-0.02em]"
                    style={{ color: ink }}
                  >
                    At a glance
                  </h2>
                  <p
                    className="mt-2 max-w-[66ch] text-[14px] leading-[1.6]"
                    style={{ color: "#2a2a2a" }}
                  >
                    The whole app in six rows. Select a task to jump to the section that explains
                    it.
                  </p>
                  <div className="mt-4 overflow-x-auto">
                    <Table className="w-full text-[13px] tabular-nums">
                      <THead>
                        <TR style={{ borderBottom: "2px solid " + ink }}>
                          <TH
                            scope="col"
                            className="w-[58px] py-2 text-left text-[10px] uppercase"
                            style={labelStyle}
                          >
                            Ref
                          </TH>
                          <TH
                            scope="col"
                            className="py-2 text-left text-[10px] uppercase"
                            style={labelStyle}
                          >
                            Task
                          </TH>
                          <TH
                            scope="col"
                            className="hidden py-2 text-left text-[10px] uppercase sm:table-cell"
                            style={labelStyle}
                          >
                            Where
                          </TH>
                          <TH
                            scope="col"
                            className="py-2 text-left text-[10px] uppercase"
                            style={labelStyle}
                          >
                            What happens
                          </TH>
                        </TR>
                      </THead>
                      <TBody>
                        {QUICK_REF.map(function (row) {
                          return (
                            <TR key={row.ref} style={{ borderBottom: "1px solid " + hairline }}>
                              <TD className="py-3 align-top text-[12px]" style={{ color: muted }}>
                                §{row.ref}
                              </TD>
                              <TD className="py-3 align-top">
                                <button
                                  type="button"
                                  onClick={function () {
                                    goToSection(row.section);
                                  }}
                                  className="obs-focus text-left text-[13px] font-bold underline-offset-4 hover:underline"
                                  style={{ color: ink }}
                                >
                                  {row.task}
                                </button>
                              </TD>
                              <TD
                                className="hidden py-3 align-top sm:table-cell"
                                style={{ color: muted }}
                              >
                                {row.where}
                              </TD>
                              <TD className="py-3 align-top" style={{ color: "#2a2a2a" }}>
                                {row.result}
                              </TD>
                            </TR>
                          );
                        })}
                      </TBody>
                    </Table>
                  </div>
                </section>

                {/* Active section */}
                <section
                  aria-labelledby="section-heading"
                  style={{ borderTop: "2px solid " + ink }}
                  className="pt-6"
                >
                  <p className="text-[10px] uppercase tabular-nums" style={labelStyle}>
                    Section {activeSection.num} of 6
                  </p>
                  <h2
                    id="section-heading"
                    className="mt-2 text-[22px] font-bold tracking-[-0.02em]"
                    style={{ color: ink }}
                  >
                    {activeSection.title}
                  </h2>
                  <p
                    className="mt-2 max-w-[66ch] text-[14px] leading-[1.6]"
                    style={{ color: "#2a2a2a" }}
                  >
                    {activeSection.intro}
                  </p>

                  <div className="mt-5">
                    {activeTopics.map(function (t) {
                      return topicBlock(t, false);
                    })}
                  </div>

                  {active === "storage" ? (
                    <div
                      className="obs-rise mt-6 p-4"
                      style={{ border: "2px solid " + ink, borderRadius: brand.radius }}
                    >
                      <h3
                        className="text-[13px] font-bold uppercase tracking-[0.12em]"
                        style={{ color: ink }}
                      >
                        This browser, right now
                      </h3>
                      <div className="mt-4 grid gap-4 sm:grid-cols-3">
                        <Stat
                          className="tabular-nums"
                          label="Notes stored here"
                          value={DEVICE.notes}
                          hint={"Last write " + DEVICE.lastWrite}
                        />
                        <Stat
                          className="tabular-nums"
                          label="Storage used"
                          value={DEVICE.bytes}
                          hint={"Of about " + DEVICE.quota + " available"}
                        />
                        <Stat
                          className="tabular-nums"
                          label="Copies elsewhere"
                          value="0"
                          hint="Not synced, not backed up"
                        />
                      </div>
                      <div
                        className="mt-4 flex items-start gap-2 pt-3"
                        style={{ borderTop: "1px solid " + hairline }}
                      >
                        <AlertCircle
                          className="mt-[2px] h-4 w-4 shrink-0"
                          aria-hidden="true"
                          style={{ color: accent }}
                        />
                        <p
                          className="max-w-[66ch] text-[13px] leading-[1.6]"
                          style={{ color: "#2a2a2a" }}
                        >
                          <span className="font-bold" style={{ color: accent }}>
                            Warning:
                          </span>{" "}
                          clearing this browser's site data deletes all {DEVICE.notes} notes. There
                          is no copy on a server and no export in this version.
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {active === "privacy" ? (
                    <div
                      className="obs-rise mt-6 p-4"
                      style={{ border: "2px solid " + ink, borderRadius: brand.radius }}
                    >
                      <h3
                        className="text-[13px] font-bold uppercase tracking-[0.12em]"
                        style={{ color: ink }}
                      >
                        Connection check
                      </h3>
                      <p
                        className="mt-2 max-w-[66ch] text-[13px] leading-[1.6]"
                        style={{ color: "#2a2a2a" }}
                      >
                        Run the one request this app can make. Open your browser's network panel
                        first and watch what goes: a health ping with no note content and no
                        identifier attached.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <Button
                          type="button"
                          disabled={check.status === "checking"}
                          onClick={function () {
                            setCheck(function (c) {
                              return {
                                status: "checking",
                                attempt: c.attempt + 1,
                                at: null,
                                ms: null,
                              };
                            });
                          }}
                          className="obs-focus h-10 rounded-none px-4 text-[13px] font-bold disabled:opacity-60"
                          style={{
                            backgroundColor: ink,
                            color: brand.backgroundColor,
                            borderRadius: brand.radius,
                          }}
                        >
                          {check.status === "checking"
                            ? "Checking…"
                            : check.status === "idle"
                              ? "Run connection check"
                              : "Run check again"}
                        </Button>
                        {check.status === "checking" ? (
                          <span
                            className="obs-blink text-[12px] uppercase tabular-nums"
                            style={labelStyle}
                          >
                            GET /health · waiting for response
                          </span>
                        ) : null}
                      </div>

                      {check.status === "ok" ? (
                        <div
                          className="obs-rise mt-4 flex items-start gap-2 p-3"
                          style={{ border: "1px solid " + hairline }}
                        >
                          <CheckCircle
                            className="mt-[2px] h-4 w-4 shrink-0"
                            aria-hidden="true"
                            style={{ color: ink }}
                          />
                          <div>
                            <p className="text-[13px] font-bold" style={{ color: ink }}>
                              Passed — GET /health returned 200 OK
                            </p>
                            <p className="mt-1 text-[12px] tabular-nums" style={{ color: muted }}>
                              {check.ms} ms · {check.at} · 0 bytes of note content sent · 0
                              third-party requests
                            </p>
                          </div>
                        </div>
                      ) : null}

                      {check.status === "error" ? (
                        <div
                          className="obs-rise mt-4 flex items-start gap-2 p-3"
                          style={{ border: "2px solid " + accent }}
                        >
                          <AlertCircle
                            className="mt-[2px] h-4 w-4 shrink-0"
                            aria-hidden="true"
                            style={{ color: accent }}
                          />
                          <div>
                            <p className="text-[13px] font-bold" style={{ color: accent }}>
                              Failed — the health endpoint did not answer
                            </p>
                            <p
                              className="mt-1 max-w-[62ch] text-[12px] leading-[1.6] tabular-nums"
                              style={{ color: "#2a2a2a" }}
                            >
                              Attempted {check.at}. You are most likely offline. Your notes are
                              unaffected: they are read and written in this browser, so writing,
                              searching and deleting all keep working with no connection at all.
                            </p>
                          </div>
                        </div>
                      ) : null}

                      {check.status === "idle" ? (
                        <p className="mt-4 text-[12px]" style={{ color: muted }}>
                          Not run yet in this session.
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </section>

                {/* Footer */}
                <footer className="mt-10 pt-5" style={{ borderTop: "2px solid " + ink }}>
                  <h2
                    className="text-[13px] font-bold uppercase tracking-[0.12em]"
                    style={{ color: ink }}
                  >
                    That is the whole app
                  </h2>
                  <p
                    className="mt-2 max-w-[66ch] text-[14px] leading-[1.6]"
                    style={{ color: "#2a2a2a" }}
                  >
                    No account to set up, no sign-in, no settings to tune. Open the list and write
                    something — the first note takes about four seconds.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      onClick={function () {
                        navigate("note-editor");
                      }}
                      className="obs-focus h-11 rounded-none px-5 text-[13px] font-bold"
                      style={{
                        backgroundColor: ink,
                        color: brand.backgroundColor,
                        borderRadius: brand.radius,
                      }}
                    >
                      <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
                      Write my first note
                    </Button>
                    <Button
                      type="button"
                      onClick={function () {
                        navigate("notes");
                      }}
                      className="obs-focus h-11 rounded-none bg-transparent px-5 text-[13px] font-bold"
                      style={{ border: "2px solid " + ink, color: ink, borderRadius: brand.radius }}
                    >
                      Back to the notes list
                    </Button>
                  </div>
                  <p className="mt-6 text-[11px] uppercase tabular-nums" style={labelStyle}>
                    {DOC.code} · Rev {DOC.revision} · {DOC.language} · No analytics on this page
                  </p>
                </footer>
              </React.Fragment>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
