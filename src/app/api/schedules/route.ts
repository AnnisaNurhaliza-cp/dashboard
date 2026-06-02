import { asc } from "drizzle-orm";
import { db, ensureDatabase } from "@/db";
import { schedules } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  await ensureDatabase();
  const data = await db
    .select()
    .from(schedules)
    .orderBy(asc(schedules.id));

  return Response.json({ data });
}
