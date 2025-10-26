import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const role = email?.startsWith("admin") ? "admin" : email?.startsWith("manager") ? "manager" : email?.startsWith("eng") ? "engineer" : "operator";
  const token = `mock.${Buffer.from(email||"user@local").toString("base64")}.token`;
  return NextResponse.json({ token, user: { id: "u_" + role, name: email || "user@local", role } });
}
