"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Edit, Trash2, Plus, Layers, FileText, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CategoryManager from "@/components/admin/CategoryManager";
import { Pagination } from "@/components/ui/pagination";

interface Blog {
  id: string;
  _id?: string;
  title: string;
  slug: string;
  status: string;
  createdAt: string;
}

async function fetchBlogs(page: number, limit: number): Promise<{ data: Blog[], meta: any }> {
  const res = await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query { 
        getBlogs(page: ${page}, limit: ${limit}) { 
          data { id title slug status createdAt } 
          meta { totalPages }
        } 
      }`,
    }),
  });
  const json = await res.json();
  return {
    data: json.data?.getBlogs?.data ?? [],
    meta: json.data?.getBlogs?.meta ?? { totalPages: 1 }
  };
}

async function deleteBlog(id: string) {
  await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `mutation { deleteBlog(id: "${id}") }`,
    }),
  });
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  // Auth guard
  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  // Fetch data on mount
  useEffect(() => {
    if (status === "authenticated") {
      setLoading(true);
      fetchBlogs(currentPage, limit)
        .then(({ data, meta }) => {
          setBlogs(data);
          setTotalPages(meta.totalPages);
        })
        .finally(() => setLoading(false));
    }
  }, [status, currentPage]);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await deleteBlog(id);
    setBlogs((prev) => prev.filter((b) => b.id !== id));
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-muted-foreground font-medium">
        Loading…
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-foreground tracking-tight">Blogs</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and organize your content.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Dialog>
            <DialogTrigger className="inline-flex items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground gap-2 shadow-sm uppercase tracking-wider font-bold text-xs h-10 px-5">
              <Layers size={16} />
              Manage Categories
            </DialogTrigger>
            <DialogContent className="max-w-5xl h-[85vh] overflow-y-auto bg-background/95 backdrop-blur-md">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl">Category Taxonomy</DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <CategoryManager />
              </div>
            </DialogContent>
          </Dialog>

          <Link href="/wp-admin/blog/new">
            <Button className="gap-2 shadow-sm uppercase tracking-wider font-bold text-xs h-10 px-5">
              <Plus size={16} />
              Create Blog
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Posts", value: blogs.length, icon: <FileText size={18} /> },
          { label: "Published", value: blogs.filter((b) => b.status === "PUBLISHED").length, icon: <Layers size={18} /> },
          { label: "Drafts", value: blogs.filter((b) => b.status === "DRAFT").length, icon: <Layers size={18} /> },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-primary bg-primary/10 p-3 rounded-full">{stat.icon}</div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</p>
              <p className="text-2xl font-serif text-foreground mt-0.5">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="font-semibold">Title</TableHead>
              <TableHead className="font-semibold hidden sm:table-cell">Status</TableHead>
              <TableHead className="font-semibold hidden md:table-cell">Date</TableHead>
              <TableHead className="font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {blogs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center text-muted-foreground text-sm">
                  No blogs yet.{" "}
                  <Link href="/wp-admin/blog/new" className="text-primary underline font-medium underline-offset-4">
                    Create your first post
                  </Link>
                </TableCell>
              </TableRow>
            ) : (
              blogs.map((blog) => (
                <TableRow key={blog.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell>
                    <div className="font-medium text-foreground text-sm">{blog.title}</div>
                    <div className="text-xs text-muted-foreground mt-1 font-mono tracking-tight truncate max-w-[200px] sm:max-w-none">/{blog.slug}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant={blog.status === "PUBLISHED" ? "default" : "secondary"} className="text-[10px] uppercase tracking-wider px-2 py-0.5">
                      {blog.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground hidden md:table-cell">
                    {new Date(isNaN(Number(blog.createdAt)) ? blog.createdAt : Number(blog.createdAt)).toLocaleDateString("en-GB", { day: 'numeric', month: 'short', year: 'numeric' })}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-accent text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                        <MoreHorizontal size={16} />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuItem onClick={() => router.push(`/wp-admin/blog/edit/${blog.id}`)} className="cursor-pointer flex items-center gap-2">
                          <Edit size={14} className="text-muted-foreground" />
                          <span>Edit Post</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(blog.id, blog.title)} className="cursor-pointer text-destructive focus:text-destructive flex items-center gap-2">
                          <Trash2 size={14} />
                          <span>Delete Post</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </div>
  );
}
