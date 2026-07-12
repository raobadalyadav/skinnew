import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// ✅ The route handler only re-exports the handler — no logic here
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
