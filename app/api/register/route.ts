import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const body = await req.json();
  const hashed = await bcrypt.hash(body.password, 10);

  try {
    const user = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hashed,
        role: body.role || "family",
        city: body.city,
      },
    });
    return NextResponse.json({ id: user.id });
  } catch (e) {
    return NextResponse.json({ error: "Email exists or invalid data" }, { status: 400 });
  }
}
