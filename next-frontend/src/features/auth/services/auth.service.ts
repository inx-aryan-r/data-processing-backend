import api from "@/api/axios";

interface RegisterPayload {
    username: String,
    email: String,
    password: String
}

interface LoginPayload {
    email: String,
    password: String
}

export const registerUser = async(userData: RegisterPayload) => {
    const response = await api.post("/auth/register", userData)
    return response.data;
}

export const loginUser = async(credentials: LoginPayload) => {
    const response = await api.post("/auth/login", credentials)
    return response.data;
}

export const logoutUser = async() => {
    const response = await api.post("/auth/logout")
    return response.data;
}

export const refreshUser = async() => {
    const response = await api.post("/auth/refresh-token");
    return response.data;
}

export const getCurrentUser = async () => {
    const response = await api.get("/auth/me");
    return response.data;
};