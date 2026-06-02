import { asc } from "drizzle-orm";
import { db, ensureDatabase } from "@/db";
import { classPrograms } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  await ensureDatabase();
  const programs = await db
    .select()
    .from(classPrograms)
    .orderBy(asc(classPrograms.level));

  return Response.json({ data: programs });
}
