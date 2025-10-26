"use client";
import LayoutShell from "@/components/LayoutShell";
import { api } from "@/lib/client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ReportPage() {
  const params = useParams<{ slug: string }>();
  const [payload, setPayload] = useState<any>(null);

  useEffect(()=>{
    api(`/api/reports/${params.slug}`).then(setPayload).catch(console.error);
  }, [params.slug]);

  return (
    <LayoutShell>
      <h2 style={{marginTop:0}}>Report • {params.slug}</h2>
      <div className="card">
        <pre style={{overflowX:"auto"}}>{JSON.stringify(payload, null, 2)}</pre>
        <p className="muted">This is raw mock data from the BFF route <code>/api/reports/{params.slug}</code>.</p>
      </div>
    </LayoutShell>
  );
}
