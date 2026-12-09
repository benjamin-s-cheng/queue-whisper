import { decide } from "./policy.js";

const rows = new Map();

function view(row, note) {
  return { ...row, note };
}

export function save(command) {
  const detail = String(command.detail || "").trim();
  const note = decide("save", detail, Number(command.priority || 1));
  if (note.startsWith("block:")) {
    const error = new Error(note);
    error.status = 400;
    throw error;
  }
  const row = {
    externalId: String(command.externalId || "").trim(),
    title: String(command.title || "").trim(),
    lane: String(command.lane || "attachment").trim(),
    detail,
    openItem: true,
    priority: Number(command.priority || 1),
    updatedAt: new Date().toISOString(),
  };
  if (!row.externalId || !row.title) {
    const error = new Error("externalId and title are required");
    error.status = 400;
    throw error;
  }
  rows.set(row.externalId, row);
  return view(row, note);
}

export function close(externalId, detail) {
  const row = load(externalId);
  const note = decide("close", detail, row.priority);
  if (note.startsWith("block:") || note.startsWith("hold:")) {
    const error = new Error(note);
    error.status = 400;
    throw error;
  }
  row.openItem = false;
  row.detail = String(detail || "").trim();
  row.updatedAt = new Date().toISOString();
  return view(row, note);
}

export function reopen(externalId) {
  const row = load(externalId);
  const note = decide("reopen", row.detail, row.priority);
  if (note.startsWith("block:")) {
    const error = new Error(note);
    error.status = 400;
    throw error;
  }
  row.openItem = true;
  row.updatedAt = new Date().toISOString();
  return view(row, note);
}

export function assign(externalId, lane) {
  if (!String(lane || "").trim()) {
    const error = new Error("lane is required");
    error.status = 400;
    throw error;
  }
  const row = load(externalId);
  const note = decide("assign", row.detail, row.priority);
  if (note.startsWith("block:")) {
    const error = new Error(note);
    error.status = 400;
    throw error;
  }
  row.lane = String(lane).trim();
  row.updatedAt = new Date().toISOString();
  return view(row, note);
}

export function get(externalId) {
  return view(load(externalId), "allow:get");
}

export function search(query, openOnly, limit) {
  const needle = String(query || "").toLowerCase();
  const cap = limit <= 0 ? 20 : Math.min(limit, 100);
  const found = [];
  for (const row of rows.values()) {
    if (openOnly && !row.openItem) continue;
    const hay = `${row.title} ${row.detail} ${row.lane}`.toLowerCase();
    if (needle && !hay.includes(needle)) continue;
    found.push(view(row, "allow:search"));
    if (found.length >= cap) break;
  }
  return found;
}

export function sweep() {
  let closed = 0;
  for (const row of rows.values()) {
    if (!row.openItem || row.priority > 2) continue;
    const note = decide("close", row.detail, row.priority);
    if (note.startsWith("block:") || note.startsWith("hold:")) continue;
    row.openItem = false;
    row.updatedAt = new Date().toISOString();
    closed += 1;
  }
  return closed;
}

export function seed() {
  if (rows.size > 0) return;
  for (let number = 1; number <= 24; number += 1) {
    save({
      externalId: "attachment-whisper-" + String(number).padStart(2, "0"),
      title: "file attachment " + number,
      lane: "attachment",
      detail: "Seeded file attachment " + number + " for whisper.",
      priority: 1 + (number % 5),
    });
  }
}

function load(externalId) {
  const row = rows.get(externalId);
  if (!row) {
    const error = new Error("missing " + externalId);
    error.status = 404;
    throw error;
  }
  return row;
}
