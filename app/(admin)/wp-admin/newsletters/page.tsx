"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Trash2, Mail } from "lucide-react";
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
import { Switch } from "@/components/ui/switch";
import { Pagination } from "@/components/ui/pagination";

interface Newsletter {
  id: string;
  email: string;
  isActive: boolean;
  createdAt: string;
}

export default function NewslettersAdminPage() {
  const { status } = useSession();
  const router = useRouter();
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    } else if (status === "authenticated") {
      fetchNewsletters();
    }
  }, [status, router, currentPage]);

  const fetchNewsletters = async () => {
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            query {
              getNewsletters(page: ${currentPage}, limit: ${limit}) {
                data {
                  id
                  email
                  isActive
                  createdAt
                }
                meta {
                  totalPages
                }
              }
            }
          `,
        }),
      });
      const data = await res.json();
      if (data.data?.getNewsletters) {
        setNewsletters(data.data.getNewsletters.data);
        setTotalPages(data.data.getNewsletters.meta.totalPages);
      }
    } catch (err) {
      console.error("Failed to fetch newsletters", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id: string, email: string, currentStatus: boolean) => {
    try {
      await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            mutation {
              updateNewsletter(id: "${id}", input: { email: "${email}", isActive: ${!currentStatus} }) {
                id
              }
            }
          `,
        }),
      });
      fetchNewsletters();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const deleteNewsletter = async (id: string) => {
    if (!confirm("Are you sure you want to delete this subscriber?")) return;
    try {
      await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `mutation { deleteNewsletter(id: "${id}") }`,
        }),
      });
      setNewsletters(newsletters.filter((n) => n.id !== id));
    } catch (err) {
      alert("Failed to delete subscriber");
    }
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-foreground tracking-tight">Newsletter Subscribers</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your email list subscriptions.
          </p>
        </div>
      </div>

      <div className="border border-border rounded-xl bg-card overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="w-[300px]">Email</TableHead>
              <TableHead>Subscribed Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {newsletters.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Mail size={24} className="text-muted-foreground/50" />
                    <p>No subscribers found</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              newsletters.map((newsletter) => {
                const dateVal = isNaN(Number(newsletter.createdAt)) 
                  ? new Date(newsletter.createdAt) 
                  : new Date(Number(newsletter.createdAt));
                
                return (
                  <TableRow key={newsletter.id} className="group">
                    <TableCell className="font-medium">{newsletter.email}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {dateVal.toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch 
                          checked={newsletter.isActive} 
                          onCheckedChange={() => toggleStatus(newsletter.id, newsletter.email, newsletter.isActive)}
                        />
                        <Badge variant={newsletter.isActive ? "default" : "secondary"} className="text-[10px]">
                          {newsletter.isActive ? "ACTIVE" : "UNSUBSCRIBED"}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => deleteNewsletter(newsletter.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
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
