import api from "@/api/axios";

export type UserRole = "admin" | "user";

export interface ManagedUser {
    _id: string;
    username: string;
    email: string;
    role: UserRole;
    createdAt: string;
    updatedAt: string;
}

export const getAllUsers = async (): Promise<ManagedUser[]> => {
    const response = await api.get("/auth/users");
    return response.data.data;
};