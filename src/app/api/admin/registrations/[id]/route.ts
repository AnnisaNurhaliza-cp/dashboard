import { eq } from "drizzle-orm";
import { db, ensureDatabase } from "@/db";
import { registrations } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { updateRegistrationSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  await ensureDatabase();
  const { response } = await requireAdmin(request);
  if (response) return response;

  const body = await request.json().catch(() => null);
  const parsed = updateRegistrationSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid registration update", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const [updated] = await db
    .update(registrations)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(registrations.id, params.id))
    .returning();

  if (!updated) {
    return Response.json({ error: "Registration not found" }, { status: 404 });
  }

  return Response.json({ data: updated });
}
