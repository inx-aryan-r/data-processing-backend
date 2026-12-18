export type UserRole = "Admin" | "User";
export type UserStatus = "Active" | "Inactive";

export interface ManagedUser {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  joinedAt: string;
}

export const users: ManagedUser[] = [
  {
    id: 1,
    username: "Rahul Sharma",
    email: "rahul@example.com",
    role: "Admin",
    status: "Active",
    joinedAt: "12 Dec 2026",
  },
  {
    id: 2,
    username: "Priya Patel",
    email: "priya@example.com",
    role: "User",
    status: "Active",
    joinedAt: "10 Dec 2026",
  },
  {
    id: 3,
    username: "Aman Verma",
    email: "aman@example.com",
    role: "User",
    status: "Inactive",
    joinedAt: "08 Dec 2026",
  },
  {
    id: 4,
    username: "Neha Singh",
    email: "neha@example.com",
    role: "Admin",
    status: "Active",
    joinedAt: "05 Dec 2026",
  },
  {
    id: 5,
    username: "Rohan Mehta",
    email: "rohan@example.com",
    role: "User",
    status: "Active",
    joinedAt: "01 Dec 2026",
  },
];