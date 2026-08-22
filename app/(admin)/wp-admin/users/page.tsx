"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Trash2, Edit, Plus, Users as UsersIcon, ShieldAlert } from "lucide-react";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pagination } from "@/components/ui/pagination";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export default function UsersAdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  // Form State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "STAFF", isActive: true });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    } else if (status === "authenticated") {
      // Basic role protection check for Users page
      const userRole = (session?.user as any)?.role;
      if (!userRole || userRole.toUpperCase() !== "ADMIN") {
        router.replace("/wp-admin");
      } else {
        fetchUsers();
      }
    }
  }, [status, router, session, currentPage]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            query {
              getUsers(page: ${currentPage}, limit: ${limit}) {
                data {
                  id
                name
                email
                role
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
      if (data.data?.getUsers) {
        setUsers(data.data.getUsers.data);
        setTotalPages(data.data.getUsers.meta.totalPages);
      }
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.role) return;
    
    // Password is required for new users
    if (!editingId && !formData.password) {
      alert("Password is required for new users");
      return;
    }

    const mutation = editingId
      ? `mutation { updateUser(id: "${editingId}", input: { name: "${formData.name}", email: "${formData.email}", password: "${formData.password}", role: "${formData.role}", isActive: ${formData.isActive} }) { id } }`
      : `mutation { createUser(input: { name: "${formData.name}", email: "${formData.email}", password: "${formData.password}", role: "${formData.role}", isActive: ${formData.isActive} }) { id } }`;

    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: mutation }),
      });
      const data = await res.json();
      
      if (data.errors) {
        alert("Error saving user: " + data.errors[0].message);
      } else {
        setIsDialogOpen(false);
        fetchUsers();
      }
    } catch (err) {
      alert("Failed to save user");
    }
  };

  const toggleStatus = async (user: User, newStatus: boolean) => {
    if (user.id === (session?.user as any)?.id) {
      alert("You cannot deactivate your own account.");
      return;
    }
    
    try {
      await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            mutation {
              updateUser(id: "${user.id}", input: { name: "${user.name}", email: "${user.email}", role: "${user.role}", isActive: ${newStatus} }) { id }
            }
          `,
        }),
      });
      fetchUsers();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const deleteUser = async (id: string) => {
    if (id === (session?.user as any)?.id) {
      alert("You cannot delete your own account.");
      return;
    }
    if (!confirm("Are you sure you want to delete this user? This cannot be undone.")) return;
    
    try {
      await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `mutation { deleteUser(id: "${id}") }`,
        }),
      });
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  const openNewDialog = () => {
    setEditingId(null);
    setFormData({ name: "", email: "", password: "", role: "STAFF", isActive: true });
    setIsDialogOpen(true);
  };

  const openEditDialog = (u: User) => {
    setEditingId(u.id);
    setFormData({ name: u.name, email: u.email, password: "", role: u.role, isActive: u.isActive });
    setIsDialogOpen(true);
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
          <h1 className="text-3xl font-serif text-foreground tracking-tight">Staff & Users</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage admin and staff accounts.
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <Button onClick={openNewDialog} className="gap-2 shadow-sm uppercase tracking-wider font-bold text-xs h-10 px-5">
            <Plus size={16} />
            Add User
          </Button>

          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">
                {editingId ? "Edit User" : "New User"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
              
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
              </div>

              <div className="space-y-2">
                <Label>Password {editingId && <span className="text-muted-foreground text-xs font-normal">(Leave blank to keep current)</span>}</Label>
                <Input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
              </div>

              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={formData.role} onValueChange={(v) => setFormData({ ...formData, role: v as string })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ADMIN">Administrator</SelectItem>
                    <SelectItem value="STAFF">Staff Member</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end pt-4">
                <Button type="submit" className="uppercase tracking-wider font-bold text-xs">
                  {editingId ? "Save Changes" : "Create User"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border border-border rounded-xl bg-card overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead>User Details</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <UsersIcon size={24} className="text-muted-foreground/50" />
                    <p>No users found</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => {
                const dateVal = isNaN(Number(user.createdAt)) 
                  ? new Date(user.createdAt) 
                  : new Date(Number(user.createdAt));
                const isMe = user.id === (session?.user as any)?.id;
                
                return (
                  <TableRow key={user.id} className="group">
                    <TableCell>
                      <div>
                        <p className="font-medium flex items-center gap-2">
                          {user.name}
                          {isMe && <Badge variant="outline" className="text-[9px]">YOU</Badge>}
                        </p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.role === "ADMIN" ? "default" : "secondary"} className="text-[10px]">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {dateVal.toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch 
                          disabled={isMe}
                          checked={user.isActive} 
                          onCheckedChange={(val) => toggleStatus(user, val)}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {!isMe && (
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" onClick={() => openEditDialog(user)} className="h-8 w-8 text-muted-foreground hover:text-primary">
                            <Edit size={14} />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => deleteUser(user.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                            <Trash2 size={14} />
                          </Button>
                        </div>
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
  );
}
