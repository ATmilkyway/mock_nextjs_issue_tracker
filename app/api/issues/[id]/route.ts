import { patchSchema } from "@/app/validationSchema";
import { NextRequest, NextResponse } from "next/server";
import delay from "delay";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getServerSession(authOptions);
  if (!session) {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const { id } = await params;
  const validation = patchSchema.safeParse(body);
  if (!validation.success)
    return NextResponse.json(
      validation.error.issues.map((issue) => ({
        path: issue.path.join(),
        message: issue.message,
      })),
      { status: 400 },
    );

  const { title, description, assignedToUserId } = body;
  if (assignedToUserId) {
    const user = await prisma.user.findUnique({
      where: { id: assignedToUserId },
    });
    if (!user)
      return NextResponse.json(
        {
          error: "Invalid user.",
        },
        { status: 400 },
      );
  }

  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(id) },
  });

  if (!issue)
    return NextResponse.json({ error: "Invalid issue" }, { status: 404 });

  const updateIssue = await prisma.issue.update({
    where: { id: issue.id },
    data: {
      title: title ?? undefined,
      description: description ?? undefined,
      assignedToUserId: assignedToUserId ?? null,  
    },
  });

  return NextResponse.json({ updateIssue });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  // await delay(10_000);
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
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
