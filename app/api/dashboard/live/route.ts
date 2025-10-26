import { NextResponse } from "next/server";
export async function GET() {
  const units = Array.from({length: 20}, () => Math.floor(Math.random()*50)+50);
  const avg = Math.round(units.reduce((a,b)=>a+b,0)/units.length);
  return NextResponse.json({ unitsPerMin: units, avgLineSpeed: avg, wifiOK: true, operator: "Alice Operator" });
}
