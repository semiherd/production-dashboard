import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({
    report: "downtime-failure",
    generatedAt: new Date().toISOString(),
    data: [{ id: 1, metric: "example", value: 42 }]
  });
}