import { NextResponse } from "next/server";
export async function GET(_: Request, { params }: { params: { slug: string }}) {
  return NextResponse.json({
    report: params.slug,
    generatedAt: new Date().toISOString(),
    data: [{ id: 1, metric: "example", value: 42 }]
  });
}
