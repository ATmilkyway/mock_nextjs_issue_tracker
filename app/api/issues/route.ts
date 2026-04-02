import prisma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const createIssueSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .min(1, { message: "Title is required" })
    .max(255, { message: "Title must be at most 255 characters long" }),
  description: z
    .string({ error: "Description is required" })
    .min(1, { message: "Description cannot be empty" }),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const validation = createIssueSchema.safeParse(body);

  if (!validation.success)
    return NextResponse.json(
      validation.error.issues.map((issue) => ({
        path: issue.path.join(),
        message: issue.message,
      })),
      { status: 400 },
    );
  const newIssues = await prisma.issue.create({
    data: {
      title: validation.data.title,
      description: validation.data.description,
    },
  });

  return NextResponse.json(newIssues, { status: 201 });
}
