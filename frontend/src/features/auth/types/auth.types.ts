
export type UserRole = "admin" | "user";

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    isActive: boolean;
    createdAt: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        user: AuthUser;
        accessToken: string;
    };
}

export interface RegisterResponse {
    success: boolean;
    message: string;
    data: AuthUser;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterInput {
    name: string;
    email: string;
    password: string;
}