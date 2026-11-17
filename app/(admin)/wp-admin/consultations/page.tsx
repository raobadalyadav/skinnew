"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Phone, Mail, MoreHorizontal, Check, Clock, CalendarDays, ExternalLink, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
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
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";

export default function ConsultationsAdminPage() {
  const [consultations, setConsultations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const fetchConsultations = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            query {
              getConsultations(page: ${currentPage}, limit: ${limit}) {
                data {
                  id
                  name
                  email
                  phone
                  serviceOfInterest
                  message
                  status
                  createdAt
                  serviceName
                  serviceSlug
                  serviceCategory
                  variantName
                  variantArea
                  variantSessions
                  variantPrice
                  isCustomPricing
                  concern
                  areaOfConcern
                  callbackTime
                  paymentPurpose
                  paymentAmount
                  paymentOrderId
                  paymentState
                  paymentTxnId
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
      setConsultations(data.data?.getConsultations?.data || []);
      setTotalPages(data.data?.getConsultations?.meta?.totalPages || 1);
    } catch (error) {
      console.error("Failed to fetch consultations:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsultations();
  }, [currentPage]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            mutation {
              updateConsultationStatus(id: "${id}", status: "${newStatus}") {
                id
                status
              }
            }
          `,
        }),
      });
      const data = await res.json();

      if (!data.errors) {
        setConsultations((prev) =>
          prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
        );
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="destructive" className="bg-orange-500/10 text-orange-600 border-orange-200">Pending</Badge>;
      case "contacted":
        return <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 border-blue-200">Contacted</Badge>;
      case "booked":
        return <Badge variant="default" className="bg-emerald-500/10 text-emerald-600 border-emerald-200 hover:bg-emerald-500/20">Booked</Badge>;
      case "completed":
        return <Badge variant="outline" className="text-muted-foreground">Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const filteredConsultations = consultations.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1.5">
        <h1 className="text-4xl font-serif tracking-tight text-foreground">Bookings & Consultations</h1>
        <p className="text-muted-foreground text-sm max-w-xl">
          Manage incoming patient requests and track their booking status.
        </p>
      </div>

      {/* ── Toolbar ──────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-4 bg-card p-2 rounded-lg border border-border shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input 
            type="text" 
            placeholder="Search by name, email, or phone..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-transparent border-none shadow-none focus-visible:ring-0" 
          />
        </div>
      </div>

      {/* ── Data Table ───────────────────────────────────────────────────── */}
      <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="hover:bg-transparent border-border">
                <TableHead className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Patient</TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Contact</TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Service Interest</TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Date</TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wider text-muted-foreground text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      Loading bookings...
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredConsultations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    No consultation requests found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredConsultations.map((c) => (
                  <TableRow key={c.id} className="group border-border hover:bg-muted/50 transition-colors">
                    <TableCell className="font-medium text-foreground">
                      <div className="flex flex-col">
                        <span>{c.name}</span>
                        {c.message && (
                          <span className="text-xs text-muted-foreground line-clamp-1 max-w-[200px]" title={c.message}>
                            "{c.message}"
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5"><Phone size={12} /> {c.phone}</div>
                        {c.email && <div className="flex items-center gap-1.5"><Mail size={12} /> {c.email}</div>}
                        {c.callbackTime && <div className="flex items-center gap-1.5"><Clock size={12} /> {c.callbackTime}</div>}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      {c.serviceName ? (
                        <div className="flex flex-col gap-1 max-w-[220px]">
                          {c.serviceSlug && c.serviceCategory ? (
                            <Link
                              href={`/services/${c.serviceCategory}/${c.serviceSlug}`}
                              target="_blank"
                              className="font-medium text-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                            >
                              {c.serviceName} <ExternalLink size={11} className="shrink-0 opacity-60" />
                            </Link>
                          ) : (
                            <span className="font-medium text-foreground">{c.serviceName}</span>
                          )}
                          {(c.variantArea || c.variantSessions || c.variantName || c.isCustomPricing || c.variantPrice) && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              {c.variantArea && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                  <Tag size={9} /> {c.variantArea}
                                </span>
                              )}
                              {c.variantSessions && (
                                <span className="text-[10px] font-medium bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                  {c.variantSessions} Sessions
                                </span>
                              )}
                              {c.isCustomPricing ? (
                                <span className="text-[10px] font-bold text-primary px-2 py-0.5 rounded-full bg-primary/10">Custom Pricing</span>
                              ) : c.variantPrice ? (
                                <span className="text-[10px] font-bold text-primary px-2 py-0.5 rounded-full bg-primary/10">₹{Number(c.variantPrice).toLocaleString("en-IN")}</span>
                              ) : null}
                            </div>
                          )}
                        </div>
                      ) : c.concern ? (
                        <div className="flex flex-col gap-1 max-w-[220px]">
                          <span className="font-medium text-foreground">{c.concern}</span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-bold text-primary px-2 py-0.5 rounded-full bg-primary/10">Concern Lead</span>
                            {c.areaOfConcern && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                <Tag size={9} /> {c.areaOfConcern}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <span className="font-medium">{c.serviceOfInterest}</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(parseInt(c.createdAt)).toLocaleDateString("en-GB", { day: 'numeric', month: 'short', year: 'numeric' })}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(c.status)}
                      {c.paymentState && (
                        <div
                          className={`mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full w-fit ${c.paymentState === "COMPLETED" ? "bg-emerald-500/10 text-emerald-600" : c.paymentState === "FAILED" ? "bg-red-500/10 text-red-600" : "bg-amber-500/10 text-amber-600"}`}
                          title={[c.paymentOrderId, c.paymentTxnId].filter(Boolean).join(" · ")}
                        >
                          {c.paymentState === "COMPLETED" ? "Paid" : c.paymentState === "FAILED" ? "Payment failed" : "Payment pending"} ₹{Number(c.paymentAmount).toLocaleString("en-IN")}
                          {c.paymentPurpose === "consultation" ? " · fee" : " · package"}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-accent text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                          <MoreHorizontal size={16} />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuGroup>
                            <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wider">Update Status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleStatusChange(c.id, "pending")} className="cursor-pointer flex items-center gap-2">
                              <Clock size={14} className="text-orange-500" /> Mark Pending
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(c.id, "contacted")} className="cursor-pointer flex items-center gap-2">
                              <Phone size={14} className="text-blue-500" /> Mark Contacted
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(c.id, "booked")} className="cursor-pointer flex items-center gap-2">
                              <CalendarDays size={14} className="text-emerald-500" /> Mark Booked
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(c.id, "completed")} className="cursor-pointer flex items-center gap-2">
                              <Check size={14} className="text-muted-foreground" /> Mark Completed
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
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
    </div>
  );
}
