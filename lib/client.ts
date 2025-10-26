const base = process.env.NEXT_PUBLIC_API_BASE_URL || "";

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const url = path.startsWith("http") ? path : base + path;
  const res = await fetch(url, { 
    ...init, 
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    cache: "no-store"
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}

// export async function api<T>(path: string, init?: RequestInit): Promise<T> {
//   const res = await fetch(path, { ...init, headers: { "Content-Type": "application/json", ...(init?.headers||{}) } });
//   if (!res.ok) {
//     const text = await res.text();
//     throw new Error(text || `Request failed: ${res.status}`);
//   }
//   return res.json() as Promise<T>;
// }
