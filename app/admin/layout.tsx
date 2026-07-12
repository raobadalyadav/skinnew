import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import LogoutButton from "@/components/admin/LogoutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  // If the user isn't logged in, redirect to the login page (unless they are already on it)
  // Wait, Next.js layouts wrap everything in the folder. So /admin/login will also use this layout.
  // We need to NOT redirect if the path is exactly /admin/login. 
  // A better approach is to wrap it here and check, but layout doesn't easily know the path.
  // Actually, standard practice in App Router is to protect routes in middleware.ts or at the page level.
  // I will protect this layout, but let's make sure /admin/login is NOT inside a folder that requires auth.
  // Wait! NextAuth handles this if we just use a server component check. But since I want to share a layout with a sidebar...
  
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#f4f4f5] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-gray-200">
          <h2 className="font-serif text-xl tracking-tight">Admin Panel</h2>
          <p className="text-[10px] tracking-widest text-gray-500 uppercase mt-1">Shrishti&apos;s</p>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-2">
          <Link href="/admin" className="px-4 py-2 text-sm font-medium rounded hover:bg-gray-100 transition-colors">
            Blogs
          </Link>
          <Link href="/admin/categories" className="px-4 py-2 text-sm font-medium rounded hover:bg-gray-100 transition-colors">
            Categories
          </Link>
          <Link href="/admin/blog/new" className="px-4 py-2 text-sm font-medium text-[#2dd4bf] rounded hover:bg-[#2dd4bf]/10 transition-colors">
            + New Blog
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-200 text-xs text-gray-500 flex flex-col gap-2">
          <p>Logged in as <b>{(session.user as any).role}</b></p>
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h2 className="font-serif text-lg">Admin Panel</h2>
          <LogoutButton />
        </div>
        
        <div className="p-6 md:p-10 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
