import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — CoreCode",
  description: "Painel administrativo do CoreCode",
  robots: "noindex, nofollow",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
