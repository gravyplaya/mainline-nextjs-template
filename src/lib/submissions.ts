import { access, appendFile, mkdir, readFile, writeFile } from "fs/promises";

import path from "path";

// Leads are stored as CSV rows in data/submissions.csv (gitignored).
// Download them via the /api/submissions route using the LEADS_KEY env var.
const DATA_DIR = path.join(process.cwd(), "data");
const CSV_FILE = path.join(DATA_DIR, "submissions.csv");

const FIELDS = [
  "timestamp",
  "name",
  "email",
  "company",
  "employees",
  "painPoints",
  "aiKnowledge",
  "timeline",
  "message",
  "agree",
] as const;

export type SubmissionRow = Record<(typeof FIELDS)[number], string>;

const CSV_HEADER = FIELDS.join(",");

/** Quote a value only when it contains a separator, quote, or line break. */
function csvEscape(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** Append a submission row, creating the file with a header row if needed. */
export async function appendSubmission(row: SubmissionRow): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const line = `${FIELDS.map((field) => csvEscape(row[field])).join(",")}\n`;

  try {
    await access(CSV_FILE);
    await appendFile(CSV_FILE, line, "utf8");
  } catch {
    await writeFile(CSV_FILE, `${CSV_HEADER}\n${line}`, "utf8");
  }
}

/** Read the whole CSV file, or null if no submissions have been stored yet. */
export async function readSubmissionsCsv(): Promise<string | null> {
  try {
    return await readFile(CSV_FILE, "utf8");
  } catch {
    return null;
  }
}
