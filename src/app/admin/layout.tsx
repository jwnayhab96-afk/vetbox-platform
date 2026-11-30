import React from "react";
import { Sidebar } from "@/components/shared/sidebar";
import { AdminGate } from "@/components/shared/admin-gate";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGate>
      <div className="flex min-h-screen bg-background">
        <div className="hidden md:block">
          <Sidebar role="admin" />
        </div>
        <div className="flex-1 flex flex-col min-w-0">
          {children}
        </div>
      </div>
    </AdminGate>
  );
}
