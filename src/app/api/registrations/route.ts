import { and, eq } from "drizzle-orm";
import { db, ensureDatabase } from "@/db";
import { classPrograms, registrations, schedules } from "@/db/schema";
import { registrationSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  await ensureDatabase();

  const body = await request.json().catch(() => null);
  const parsed = registrationSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid registration data", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const program = await db
    .select({ id: classPrograms.id })
    .from(classPrograms)
    .where(eq(classPrograms.id, parsed.data.classProgramId))
    .limit(1);

  if (!program.length) {
    return Response.json({ error: "Class program not found" }, { status: 404 });
  }

  const schedule = await db
    .select({ id: schedules.id })
    .from(schedules)
    .where(
      and(
        eq(schedules.id, parsed.data.scheduleId),
        eq(schedules.classProgramId, parsed.data.classProgramId)
      )
    )
    .limit(1);

  if (!schedule.length) {
    return Response.json(
      { error: "Schedule does not match the selected class program" },
      { status: 400 }
    );
  }

  const [registration] = await db
    .insert(registrations)
    .values(parsed.data)
    .returning();

  return Response.json({ data: registration }, { status: 201 });
}
