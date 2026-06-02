import { eq, sql } from "drizzle-orm";
import { db, ensureDatabase } from "@/db";
import { classPrograms, registrations } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  await ensureDatabase();

  const [activeStudents] = await db
    .select({ value: sql<number>`cast(count(*) as int)` })
    .from(registrations)
    .where(eq(registrations.status, "confirmed"));

  const [classLevels] = await db
    .select({ value: sql<number>`cast(count(*) as int)` })
    .from(classPrograms)
    .where(eq(classPrograms.isActive, true));

  return Response.json({
    data: {
      activeStudents: Number(activeStudents.value),
      expertTutors: 4,
      classLevels: Number(classLevels.value)
    }
  });
}
