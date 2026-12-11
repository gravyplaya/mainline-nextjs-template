import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { readSubmissionsCsv } from "@/lib/submissions";

// Never cache — this returns live lead data.
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const expected = process.env.LEADS_KEY;
  const provided =
    request.nextUrl.searchParams.get("key") ??
    request.headers.get("x-leads-key");

  // Fail closed: no key configured, or wrong key -> pretend the route doesn't exist.
  if (!expected || provided !== expected) {
    return new NextResponse("Not found", { status: 404 });
  }

  const csv = await readSubmissionsCsv();
  if (csv === null) {
    return new NextResponse("No submissions yet", { status: 404 });
  }

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="tavonni-leads.csv"',
      "Cache-Control": "no-store",
    },
  });
}
