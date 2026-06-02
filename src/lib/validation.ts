import { z } from "zod";

export const registrationSchema = z.object({
  fullName: z.string().trim().min(3).max(100),
  whatsappNumber: z
    .string()
    .trim()
    .regex(/^(08|\+628)[0-9]{8,13}$/),
  age: z.coerce.number().int().min(4).max(60),
  classProgramId: z.string().trim().min(1),
  scheduleId: z.string().trim().min(1),
  address: z.string().trim().min(10).max(500)
});

export const updateRegistrationSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled"]).optional(),
  notes: z.string().max(1000).nullable().optional()
});
