import { NextResponse } from "next/server";
export async function GET() {
  const alerts = [
    { id:"a1", type:"sensor", message:"Checkweigher offline", acknowledged:false, ts: Date.now()-120000 },
    { id:"a2", type:"wifi", message:"Line 2 Wi‑Fi weak", acknowledged:true, ts: Date.now()-3600000 }
  ];
  return NextResponse.json(alerts);
}
