import z from "zod";

export const registerSchema = z.object({
    username: z
        .string()
        .min(6, "Username must be atleast of 6 characters")
        .max(30, "Username must not be longer then 30 characters"),

    email: z
        .string("")
        .email("Invalid email address"),

    password: z
        .string()
        .min(8, "Password must be atleast of 8 letters")
})

export const loginSchema = z.object({
    email: z
        .string()
        .email("Invalid email address"),

    password: z
        .string()
        .min(1, "Password is required")
})