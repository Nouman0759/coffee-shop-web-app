import { NextResponse } from "next/server";
import crypto from "crypto";
import { readDB, writeDB } from "@/lib/db";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const name = body?.name?.trim();
  const email = body?.email?.trim();
  const message = body?.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  const db = readDB();
  db.contactMessages.push({
    id: crypto.randomUUID(),
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  });
  writeDB(db);

  return NextResponse.json({ ok: true }, { status: 201 });
}
