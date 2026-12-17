"use client";

export default function UserManagementPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    User Management
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage registered users and their roles.
                </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-800">
                    User Management Dashboard
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    User management functionality will be implemented here.
                </p>
            </div>
        </div>
    );
}