import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { createOrder, getOrdersForUser } from "@/services/orderService";

export async function GET() {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: "You need to log in first." }, { status: 401 });
  }
  const orders = await getOrdersForUser(user.id);
  return NextResponse.json({ orders });
}

export async function POST(request) {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: "You need to log in first." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const items = body?.items;
  const customer = body?.customer;

  try {
    const order = await createOrder({ userId: user.id, items, customer });
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
