"use server";
import { actionClient } from "./safe-action";

import { formSchema } from "@/lib/form-schema";
import { appendSubmission, type SubmissionRow } from "@/lib/submissions";

// Real humans leave the honeypot empty and need a few seconds to fill in the
// form. Anything that fails these checks gets the same success response as a
// real submission, so bots don't learn to adapt and retry.
const MIN_FILL_TIME_MS = 3_000;

export const serverAction = actionClient
  .inputSchema(formSchema)
  .action(async ({ parsedInput }) => {
    // Missing startedAt means the payload wasn't created by our form (elapsed 0).
    const elapsedMs = Date.now() - (parsedInput.startedAt ?? Date.now());

    if (parsedInput.website || elapsedMs < MIN_FILL_TIME_MS) {
      // eslint-disable-next-line no-console
      console.warn("Blocked bot submission", {
        honeypotFilled: Boolean(parsedInput.website),
        elapsedMs,
      });
      return {
        success: true,
        message: "Form submitted successfully",
      };
    }

    // Store the lead in data/submissions.csv.
    // Download via /api/submissions?key=$LEADS_KEY (set in .env.local).
    const row: SubmissionRow = {
      timestamp: new Date().toISOString(),
      name: parsedInput.name,
      email: parsedInput.email,
      company: parsedInput.company ?? "",
      employees: parsedInput.employees ?? "",
      painPoints: parsedInput.painPoints,
      aiKnowledge: parsedInput.aiKnowledge,
      timeline: parsedInput.timeline,
      message: parsedInput.message,
      agree: parsedInput.agree ? "yes" : "no",
    };
    await appendSubmission(row);

    // eslint-disable-next-line no-console
    console.log("New lead stored:", row.timestamp, row.email);

    return {
      success: true,
      message: "Form submitted successfully",
    };
  });
