import { desc } from "drizzle-orm";
import { db, ensureDatabase } from "@/db";
import { registrations } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  await ensureDatabase();
  const { response } = await requireAdmin(request);
  if (response) return response;

  const data = await db
    .select()
    .from(registrations)
    .orderBy(desc(registrations.createdAt));

  return Response.json({ data });
}
