// lib/validations.ts
import { z } from "zod";

export const createLinkSchema = z.object({
  url: z.string().url("Please enter a valid URL"),
  customCode: z
    .string()
    .regex(
      /^[A-Za-z0-9]{0,8}$/,
      "Custom code must be 1-8 alphanumeric characters"
    )
    .optional()
    .or(z.literal("")),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;
