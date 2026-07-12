"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="flex items-center gap-2 text-[#2dd4bf] hover:text-[#5eead4] transition-colors font-medium text-sm mt-4"
    >
      <LogOut size={16} />
      Sign Out
    </button>
  );
}
