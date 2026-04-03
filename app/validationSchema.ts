import {z} from "zod";

 
export const createIssueSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .min(1, { message: "Title is required" })
    .max(255, { message: "Title must be at most 255 characters long" }),
  description: z
    .string({ error: "Description is required" })
    .min(1, { message: "Description cannot be empty" }),
});
