import { ReactNode } from "react";
import Sidebar from "./Sidebar";

export default function LayoutShell({ children }: { children: ReactNode }) {
  return (
    <div className="container">
      <Sidebar />
      <main className="section">{children}</main>
    </div>
  );
}
