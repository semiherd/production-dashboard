export const ModeBadge= () => {
  const isLive = !!process.env.NEXT_PUBLIC_API_BASE_URL;
  const label = isLive ? "⚙️ Live Mode" : "🧩 Mock Mode";
  const color = isLive ? "#2563EB" : "#16A34A";
  return (
    <div
      style={{
        margin: "8px 0 12px 0",
        background: color,
        color: "white",
        padding: "4px 10px",
        borderRadius: "8px",
        fontSize: "12px",
        display: "inline-block",
      }}
    >
      {label}
    </div>
  );
}
