import { NextResponse } from "next/server";
export async function GET() {
  const sessions = Array.from({length: 7}, (_,d)=> ({
    date: new Date(Date.now()-d*86400000).toISOString().slice(0,10),
    product: ["Pineapple","Watermelon","Melon","Kiwi"][d%4],
    durationMin: 120 + d*7,
    avgSpeed: 72 + d
  }));
  return NextResponse.json({ sessions });
}
