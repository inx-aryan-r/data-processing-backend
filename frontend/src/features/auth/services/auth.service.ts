import api from "../../../api/axios";
import {
    setAccessToken, clearAccessToken
} from "../utils/tokenStore";

import type {
    LoginCredentials,
    LoginResponse,
    RegisterInput,
    RegisterResponse,
} from "../types/auth.types";

import type { AuthUser } from "../types/auth.types";

// Login API
export const loginUser = async (
    credentials: LoginCredentials
): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(
        "/auth/login",
        credentials
    );

    setAccessToken(response.data.data.accessToken);

    return response.data;
};

// Registration API
export const registerUser = async (
    userData: RegisterInput
): Promise<RegisterResponse> => {
    const response = await api.post<RegisterResponse>(
        "/auth/register",
        userData
    );

    return response.data;
};

// Restore user session
export const refreshSession = async (): Promise<AuthUser> => {
    try {
        const response = await api.post<{
            success: boolean;
            message: string;
            data: {
                accessToken: string;
            };
        }>("/auth/refresh");

        setAccessToken(response.data.data.accessToken);

        const userResponse = await api.get<{
            success: boolean;
            message: string;
            data: AuthUser;
        }>("/auth/me");

        return userResponse.data.data;
    } catch (error) {
        clearAccessToken();
        throw error;
    }
};

// Logout API
export const logoutUser = async (): Promise<void> => {
    await api.post("/auth/logout");

    clearAccessToken();
};