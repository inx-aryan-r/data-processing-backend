"use client";

import { useEffect, useState } from "react";
import { getAllUsers, type ManagedUser } from "@/features/users/user.data";
import { Users, ShieldCheck, Search } from "lucide-react";
import { useAuth } from "@/app/providers/AuthProvider";
import { useRouter } from "next/navigation";

export default function UserManagementPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      if (authLoading || user?.role !== "admin") return;
      try {
        setLoading(true);
        setError(null);

        const data = await getAllUsers();
        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setError("Unable to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [authLoading, user?.role]);

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  );

  const totalUsers = users.length;
  const admins = users.filter((user) => user.role === "admin").length;
  const regularUsers = users.filter((user) => user.role === "user").length;

  const statistics = [
    { title: "Total Users", value: totalUsers, icon: Users },
    { title: "Administrators", value: admins, icon: ShieldCheck },
    { title: "Regular Users", value: regularUsers, icon: Users },
  ];

  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-slate-500">Checking permissions...</p>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <h1 className="text-6xl font-bold text-red-600">403</h1>

        <h2 className="mt-4 text-2xl font-semibold text-slate-900">
          Access Denied
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          You don't have permission to access this resource.
        </p>

        <button
          onClick={() => router.push("/dashboard")}
          className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
        <p className="mt-1 text-sm text-slate-500">
          Monitor and manage registered users across your platform.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>
                <div className="rounded-lg bg-indigo-50 p-2">
                  <Icon size={20} className="text-indigo-600" />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-slate-900">
                {loading ? "—" : stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* User List */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* List Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">All Users</h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredUsers.length} of {totalUsers} registered users
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <Search size={17} className="text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full text-sm outline-none sm:w-48"
            />
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="p-10 text-center text-sm text-slate-500">
            Loading users...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="p-10 text-center text-sm text-red-600">{error}</div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredUsers.length === 0 && (
          <div className="p-10 text-center text-sm text-slate-500">
            {search ? "No users match your search." : "No users found."}
          </div>
        )}

        {/* Column Headings and User Rows */}
        {!loading && !error && filteredUsers.length > 0 && (
          <div className="overflow-x-auto">
            <div className="min-w-[700px]">
              <div className="grid grid-cols-[1.2fr_1.5fr_0.8fr_1fr] gap-4 bg-slate-50 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span>User</span>
                <span>Email</span>
                <span>Role</span>
                <span>Joined Date</span>
              </div>

              <div className="divide-y divide-slate-100">
                {filteredUsers.map((user) => (
                  <div
                    key={user._id}
                    className="grid grid-cols-[1.2fr_1.5fr_0.8fr_1fr] items-center gap-4 px-6 py-4 transition-colors hover:bg-slate-50"
                  >
                    <span className="font-medium text-slate-800">
                      {user.username}
                    </span>

                    <span className="text-sm text-slate-500">{user.email}</span>

                    <span>
                      <span
                        className={
                          user.role === "admin"
                            ? "rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700"
                            : "rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                        }
                      >
                        {user.role === "admin" ? "Admin" : "User"}
                      </span>
                    </span>

                    <span className="text-sm text-slate-500">
                      {new Date(user.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
