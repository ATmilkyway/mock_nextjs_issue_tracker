import { z } from "zod";

export const issueSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .min(1, { message: "Title is required" })
    .max(255, { message: "Title must be at most 255 characters long" }),
  description: z
    .string({ error: "Description is required" })
    .max(65535)
    .min(1, { message: "Description cannot be empty" }),
});

export const patchSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .min(1, { message: "Title is required" })
    .max(255, { message: "Title must be at most 255 characters long" })
    .optional(),
  description: z
    .string({ error: "Description is required" })
    .min(1, { message: "Description cannot be empty" })
    .max(65535)
    .optional(),
  assignedToUserId: z
    .string()
    .min(1, "AssignedToUserId is required")
    .max(255)
    .optional()
    .nullable(),
});
