"use client";

import { users } from "@/features/users/user.data";
import { Users, UserCheck, UserX, ShieldCheck, Search } from "lucide-react";

export default function UserManagementPage() {
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive",
  ).length;
  const admins = users.filter((user) => user.role === "Admin").length;

  const statistics = [
    { title: "Total Users", value: totalUsers, icon: Users },
    { title: "Active Users", value: activeUsers, icon: UserCheck },
    { title: "Inactive Users", value: inactiveUsers, icon: UserX },
    { title: "Administrators", value: admins, icon: ShieldCheck },
  ];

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
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
                {stat.value}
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
              Showing {totalUsers} registered users
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <Search size={17} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search users..."
              className="w-full text-sm outline-none sm:w-48"
            />
          </div>
        </div>

        {/* Column Headings and User Rows */}
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-[1.2fr_1.5fr_0.8fr_0.8fr_1fr] gap-4 bg-slate-50 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <span>User</span>
              <span>Email</span>
              <span>Role</span>
              <span>Status</span>
              <span>Joined Date</span>
            </div>

            <div className="divide-y divide-slate-100">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="grid grid-cols-[1.2fr_1.5fr_0.8fr_0.8fr_1fr] items-center gap-4 px-6 py-4 transition-colors hover:bg-slate-50"
                >
                  <span className="font-medium text-slate-800">
                    {user.username}
                  </span>

                  <span className="text-sm text-slate-500">{user.email}</span>

                  <span>
                    <span
                      className={
                        user.role === "Admin"
                          ? "rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700"
                          : "rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                      }
                    >
                      {user.role}
                    </span>
                  </span>

                  <span>
                    <span
                      className={
                        user.status === "Active"
                          ? "rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700"
                          : "rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700"
                      }
                    >
                      {user.status}
                    </span>
                  </span>

                  <span className="text-sm text-slate-500">
                    {user.joinedAt}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
