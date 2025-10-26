import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({
    report: "operator-performance",
    generatedAt: new Date().toISOString(),
    data: [{ id: 1, metric: "example", value: 42 }]
  });
}