import { config } from "dotenv";
import { eq } from "drizzle-orm";
import { db, closeDatabase } from "../src/db";
import { classPrograms, schedules } from "../src/db/schema";
import { seedPrograms, seedSchedules } from "../src/db/seed";

config({ path: ".env.local", quiet: true });
config({ quiet: true });

async function main() {
  const existingPrograms = await db
    .select({ id: classPrograms.id })
    .from(classPrograms)
    .limit(1);

  if (!existingPrograms.length) {
    await db.insert(classPrograms).values(seedPrograms);
    await db.insert(schedules).values(seedSchedules);
    console.log("Seeded class programs and schedules.");
    return;
  }

  for (const program of seedPrograms) {
    await db
      .insert(classPrograms)
      .values(program)
      .onConflictDoUpdate({
        target: classPrograms.id,
        set: {
          name: program.name,
          level: program.level,
          category: program.category,
          focusArea: program.focusArea,
          durationWeeks: program.durationWeeks ?? 12,
          price: program.price,
          mode: program.mode,
          isActive: program.isActive ?? true,
          updatedAt: new Date()
        }
      });
  }

  for (const schedule of seedSchedules) {
    await db
      .insert(schedules)
      .values(schedule)
      .onConflictDoUpdate({
        target: schedules.id,
        set: {
          classProgramId: schedule.classProgramId,
          dayOfWeek: schedule.dayOfWeek,
          startTime: schedule.startTime,
          endTime: schedule.endTime,
          mode: schedule.mode,
          maxStudents: schedule.maxStudents ?? 15
        }
      });
  }

  const rows = await db
    .select({ id: classPrograms.id })
    .from(classPrograms)
    .where(eq(classPrograms.isActive, true));

  console.log(`Seed complete. Active programs: ${rows.length}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabase();
  });
