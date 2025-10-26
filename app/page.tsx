"use client";
import LayoutShell from "@/components/LayoutShell";
import { Line } from "react-chartjs-2";
import { Chart, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from "chart.js";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";

Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

type LivePayload = { unitsPerMin:number[]; avgLineSpeed:number; wifiOK:boolean; operator:string };
export default function HomePage() {
  const [data, setData] = useState<LivePayload | null>(null);

  useEffect(() => {
    api<LivePayload>("/api/dashboard/live").then(setData).catch(console.error);
  }, []);

  return (
    <LayoutShell>
      <h2 style={{marginTop:0}}>Live View</h2>
      <div className="grid">
        <div className="card col-6">
          <div className="badge">Avg speed: {data?.avgLineSpeed ?? 0} u/min</div>
          <Line data={{ 
            labels: (data?.unitsPerMin ?? Array.from({length:20}, (_,i)=>i)).map((_,i)=>`t-${20-i}`),
            datasets: [{ label: "Units/min", data: data?.unitsPerMin ?? Array.from({length:20}, ()=>0) }]
          }} options={{ responsive: true, plugins: { legend: { display: true }}}} />
        </div>
        <div className="card col-6">
          <h3>Status</h3>
          <ul>
            <li>Wi‑Fi: <strong>{data?.wifiOK ? "OK" : "Down"}</strong></li>
            <li>Operator: <strong>{data?.operator ?? "-"}</strong></li>
          </ul>
        </div>
        <div className="card col-12">
          <h3>Alerts</h3>
          <p className="muted">Recent alerts load from <code>/api/alerts</code>.</p>
        </div>
      </div>
    </LayoutShell>
  );
}
