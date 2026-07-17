"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BarChart2, Globe, Monitor, Smartphone, Tablet, Search, Filter } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Pagination } from "@/components/ui/pagination";

interface AnalyticsEvent {
  id: string;
  ipAddress: string;
  userAgent: string;
  deviceType: string;
  os?: string;
  browser?: string;
  referrer: string;
  url: string;
  pathname: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  createdAt: string;
}

export default function AnalyticsAdminPage() {
  const { status } = useSession();
  const router = useRouter();
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 20;

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    } else if (status === "authenticated") {
      fetchAnalytics();
    }
  }, [status, router, currentPage]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            query {
              getRecentAnalytics(page: ${currentPage}, limit: ${limit}) {
                data {
                id
                ipAddress
                userAgent
                deviceType
                os
                browser
                referrer
                pathname
                utmSource
                utmMedium
                utmCampaign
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
      const result = await res.json();
      if (result.data?.getRecentAnalytics) {
        setEvents(result.data.getRecentAnalytics.data);
        setTotalPages(result.data.getRecentAnalytics.meta.totalPages);
      }
    } catch (err) {
      console.error("Failed to fetch analytics", err);
    } finally {
      setLoading(false);
    }
  };

  const getDeviceIcon = (device: string) => {
    switch (device?.toLowerCase()) {
      case "mobile": return <Smartphone size={16} className="text-pink-500" />;
      case "tablet": return <Tablet size={16} className="text-purple-500" />;
      case "desktop": return <Monitor size={16} className="text-blue-500" />;
      default: return <Globe size={16} className="text-muted-foreground" />;
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-sm text-muted-foreground gap-4">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        Loading Analytics...
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-serif text-foreground tracking-tight flex items-center gap-3">
          <BarChart2 className="text-primary" /> Traffic Analytics
        </h1>
        <p className="text-sm text-muted-foreground">
          Detailed log of all recent visitors, including referrer data, UTM parameters, and IP addresses.
        </p>
      </div>

      <div className="border border-border rounded-xl bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="whitespace-nowrap">Time</TableHead>
                <TableHead className="whitespace-nowrap">IP Address</TableHead>
                <TableHead className="whitespace-nowrap">Device</TableHead>
                <TableHead className="whitespace-nowrap">Page Visited</TableHead>
                <TableHead className="whitespace-nowrap">Referrer</TableHead>
                <TableHead className="whitespace-nowrap">UTM Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-48 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <BarChart2 size={32} className="text-muted-foreground/30" />
                      <p>No analytics data captured yet.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                events.map((event) => {
                  const date = isNaN(Number(event.createdAt)) 
                    ? new Date(event.createdAt) 
                    : new Date(Number(event.createdAt));
                    
                  return (
                    <TableRow key={event.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="text-muted-foreground whitespace-nowrap">
                        <div className="text-xs">{date.toLocaleDateString()}</div>
                        <div className="font-medium text-foreground">{date.toLocaleTimeString()}</div>
                      </TableCell>
                      
                      <TableCell>
                        <Badge variant="outline" className="font-mono text-xs tracking-wider bg-background">
                          {event.ipAddress || "Unknown"}
                        </Badge>
                      </TableCell>
                      
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            {getDeviceIcon(event.deviceType)}
                            <span className="text-sm font-medium">{event.deviceType || "Unknown"}</span>
                          </div>
                          <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                            <span>{event.os || "Unknown OS"}</span>
                            <span>•</span>
                            <span>{event.browser || "Unknown Browser"}</span>
                          </div>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <a 
                          href={event.pathname} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="max-w-[250px] truncate font-medium text-primary hover:underline block" 
                          title={event.pathname}
                        >
                          {event.pathname}
                        </a>
                      </TableCell>
                      
                      <TableCell>
                        {event.referrer && event.referrer !== "Direct" && event.referrer !== "Direct / None" ? (
                          <a 
                            href={event.referrer} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="max-w-[200px] truncate text-sm text-muted-foreground hover:text-primary hover:underline block" 
                            title={event.referrer}
                          >
                            {event.referrer}
                          </a>
                        ) : (
                          <div className="max-w-[200px] truncate text-sm text-muted-foreground" title={event.referrer}>
                            {event.referrer || "Direct / None"}
                          </div>
                        )}
                      </TableCell>
                      
                      <TableCell>
                        {(event.utmSource || event.utmMedium || event.utmCampaign) ? (
                          <div className="flex flex-wrap gap-1">
                            {event.utmSource && <Badge variant="secondary" className="text-[9px]">SRC: {event.utmSource}</Badge>}
                            {event.utmMedium && <Badge variant="secondary" className="text-[9px]">MED: {event.utmMedium}</Badge>}
                            {event.utmCampaign && <Badge variant="secondary" className="text-[9px]">CAM: {event.utmCampaign}</Badge>}
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground/50">-</span>
                        )}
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
    </div>
  );
}
