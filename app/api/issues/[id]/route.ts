import { issueSchema } from "@/app/validationSchema";
import prisma from "@/prisma/client";
import { error } from "console";
import { Princess_Sofia } from "next/font/google";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const body = await request.json();
  const { id } = await params;
  const validation = issueSchema.safeParse(body);
  if (!validation.success)
    return NextResponse.json(
      validation.error.issues.map((issue) => ({
        path: issue.path.join(),
        message: issue.message,
      })),
      { status: 400 },
    );

  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(id) },
  });

  if (!issue)
    return NextResponse.json({ error: "Invalid issue" }, { status: 404 });

  const updateIssue = await prisma.issue.update({
    where: { id: issue.id },
    data: {
      ...validation.data,
    },
  });

  return NextResponse.json({ updateIssue });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(id) },
  });

  if (!issue)
    return NextResponse.json(
      {
        error: "Invalid issue",
      },
      { status: 404 },
    );
  await prisma.issue.delete({
    where: { id: parseInt(id) },
  });

  return NextResponse.json({});
}
