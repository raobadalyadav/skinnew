"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, FileText, Layers, Scissors, ArrowUpRight, Activity, Mail, Image as ImageIcon, Eye, BarChart2 } from "lucide-react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function DashboardOverview() {
  const [stats, setStats] = useState<any>(null);
  const [recentVisitors, setRecentVisitors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: `
              query {
                getDashboardStats {
                  totalBlogs
                  totalServices
                  totalConsultations
                  pendingConsultations
                  totalCategories
                  totalNewsletters
                  totalTransformations
                  totalUsers
                  totalViews
                  uniqueVisitors
                  viewsChartData {
                    name
                    views
                    visitors
                  }
                }
                getRecentAnalytics(page: 1, limit: 5) {
                  data {
                    id
                    ipAddress
                    deviceType
                    os
                    browser
                    referrer
                    url
                    pathname
                    utmSource
                    utmMedium
                    utmCampaign
                    createdAt
                  }
                }
              }
            `,
          }),
        });
        const data = await res.json();
        setStats(data.data?.getDashboardStats);
        setRecentVisitors(data.data?.getRecentAnalytics?.data || []);
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      title: "Pending Bookings",
      value: stats?.pendingConsultations || 0,
      icon: Users,
      href: "/wp-admin/consultations",
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      borderColor: "border-orange-500/20",
    },
    {
      title: "Total Bookings",
      value: stats?.totalConsultations || 0,
      icon: Activity,
      href: "/wp-admin/consultations",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
    },
    {
      title: "Services Active",
      value: stats?.totalServices || 0,
      icon: Scissors,
      href: "/wp-admin/services",
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      borderColor: "border-emerald-500/20",
    },
    {
      title: "Published Blogs",
      value: stats?.totalBlogs || 0,
      icon: FileText,
      href: "/wp-admin/blogs",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
    },
    {
      title: "Subscribers",
      value: stats?.totalNewsletters || 0,
      icon: Mail,
      href: "/wp-admin/newsletters",
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20",
    },
    {
      title: "Page Views",
      value: stats?.totalViews || 0,
      icon: Eye,
      href: "#",
      color: "text-blue-600",
      bg: "bg-blue-600/10",
      borderColor: "border-blue-600/20",
    },
    {
      title: "Unique Visitors",
      value: stats?.uniqueVisitors || 0,
      icon: BarChart2,
      href: "#",
      color: "text-rose-500",
      bg: "bg-rose-500/10",
      borderColor: "border-rose-500/20",
    },
    {
      title: "Transformations",
      value: stats?.totalTransformations || 0,
      icon: ImageIcon,
      href: "/wp-admin/transformations",
      color: "text-pink-500",
      bg: "bg-pink-500/10",
      borderColor: "border-pink-500/20",
    },
    {
      title: "Staff Users",
      value: stats?.totalUsers || 0,
      icon: Users,
      href: "/wp-admin/users",
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
      borderColor: "border-indigo-500/20",
    },
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-foreground flex items-center gap-4">
          Overview
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          Welcome back to the Skin By Srishti Administration portal. Here is a high-level overview of your platform's data.
        </p>
      </div>

      {/* ── Metric Cards ─────────────────────────────────────────────────── */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-40 rounded-2xl bg-card border border-border animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={card.title}
            >
              <Link
                href={card.href}
                className={`group block h-full bg-card rounded-2xl p-6 border ${card.borderColor} shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.bg} ${card.color}`}>
                    <card.icon size={24} />
                  </div>
                  <ArrowUpRight size={20} className="text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <div>
                  <p className="text-4xl font-serif font-bold text-foreground mb-1">{card.value}</p>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                    {card.title}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {/* ── Traffic Overview Chart ────────────────────────────────────────── */}
      {!loading && stats?.viewsChartData && (
        <div className="bg-card p-6 md:p-8 rounded-3xl border border-border shadow-sm">
          <div className="mb-6">
            <h3 className="font-serif text-2xl font-bold">Traffic Overview</h3>
            <p className="text-muted-foreground text-sm">Page views and unique visitors over the last 7 days.</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.viewsChartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "hsl(var(--background))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                  itemStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Line 
                  type="monotone" 
                  dataKey="views" 
                  name="Page Views"
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  dot={{ r: 4, strokeWidth: 2 }}
                  activeDot={{ r: 6 }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="visitors" 
                  name="Unique Visitors"
                  stroke="#f43f5e" 
                  strokeWidth={3} 
                  dot={{ r: 4, strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── Quick Actions ─────────────────────────────────────────────────── */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-border/40">
          <div className="bg-muted/30 p-8 rounded-3xl border border-border">
            <h3 className="font-serif text-2xl mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/wp-admin/services/new" className="flex items-center justify-between p-4 bg-background rounded-xl border border-border hover:border-primary transition-colors group">
                <span className="font-medium text-sm">Add New Service</span>
                <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary" />
              </Link>
              <Link href="/wp-admin/blog/new" className="flex items-center justify-between p-4 bg-background rounded-xl border border-border hover:border-primary transition-colors group">
                <span className="font-medium text-sm">Draft a New Blog Post</span>
                <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary" />
              </Link>
            </div>
          </div>

          <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10 flex flex-col justify-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 text-primary">
              <Layers size={32} />
            </div>
            <h3 className="font-serif text-2xl mb-2">Category Taxonomy</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              You currently have <span className="font-bold text-foreground">{stats?.totalCategories} active categories</span> organizing your platform's content. You can add more categories directly when writing a new blog post!
            </p>
          </div>
        </div>
      )}

      {/* ── Recent Visitors Table ─────────────────────────────────────────── */}
      {!loading && recentVisitors.length > 0 && (
        <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden mt-8">
          <div className="p-6 md:p-8 border-b border-border/50">
            <h3 className="font-serif text-2xl font-bold">Recent Visitors</h3>
            <p className="text-muted-foreground text-sm">Real-time view of the latest active users on your platform.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/30 text-muted-foreground font-medium uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-6 py-4">IP Address</th>
                  <th className="px-6 py-4">Device & OS</th>
                  <th className="px-6 py-4">Page Visited</th>
                  <th className="px-6 py-4">Referrer</th>
                  <th className="px-6 py-4">UTM Data</th>
                  <th className="px-6 py-4 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {recentVisitors.map((visit) => {
                  const date = isNaN(Number(visit.createdAt)) ? new Date(visit.createdAt) : new Date(Number(visit.createdAt));
                  return (
                    <tr key={visit.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs">{visit.ipAddress}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-foreground">{visit.deviceType || "Unknown"}</span>
                          <span className="text-[10px] text-muted-foreground">
                            {visit.os || "Unknown"} • {visit.browser || "Unknown"}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 max-w-[200px] truncate text-primary">{visit.pathname}</td>
                      <td className="px-6 py-4 truncate max-w-[150px]">{visit.referrer || "Direct"}</td>
                      <td className="px-6 py-4">
                        {visit.utmSource ? (
                          <div className="flex flex-col text-[10px]">
                            <span><span className="font-medium">src:</span> {visit.utmSource}</span>
                            {visit.utmMedium && <span><span className="font-medium">med:</span> {visit.utmMedium}</span>}
                            {visit.utmCampaign && <span><span className="font-medium">cmp:</span> {visit.utmCampaign}</span>}
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-xs">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right text-muted-foreground whitespace-nowrap">
                        {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-border/50 bg-muted/10 text-center">
            <Link href="/wp-admin/analytics" className="text-sm font-medium text-primary hover:underline flex items-center justify-center gap-1">
              View All Analytics <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
