import z from "zod";

export const registerSchema = z
  .object({
    name: z.string().trim().min(3),
    email: z.email(),
    password: z.string().min(6),
  })
  .strict();

export type RegisterSchema = z.infer<typeof registerSchema>;
