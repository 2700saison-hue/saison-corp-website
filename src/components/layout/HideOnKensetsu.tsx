"use client";

import { usePathname } from "next/navigation";

// 建設業向けの特設は専用のヘッダー・フッターを使うので、共通のものを出さない
export default function HideOnKensetsu({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return pathname === "/kensetsu" || pathname.startsWith("/kensetsu/") ? null : <>{children}</>;
}
