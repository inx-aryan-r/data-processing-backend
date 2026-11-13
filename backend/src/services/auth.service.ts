
import bcrypt from "bcrypt";
import User from "../models/user.model";
import {
    RegisterInput,
    LoginInput,
} from "../validators/auth.validator";
import jwt from "jsonwebtoken";
import { createHash } from "crypto";
import Session from "../models/session.model";

// Hash refresh token
const hashRefreshToken = (token: string): string => {
    return createHash("sha256")
        .update(token)
        .digest("hex");
};

// Register
export const registerUser = async (data: RegisterInput) => {
    const { name, email, password } = data;

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
        email: normalizedEmail,
    });

    if (existingUser) {
        throw new Error("EMAIL_ALREADY_EXISTS");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "user",
    });

    return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        createdAt: user.createdAt,
    };
};

// Login
export const loginUser = async (data: LoginInput) => {
    const { email, password } = data;

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({
        email: normalizedEmail,
    }).select("+password");

    if (!user || !user.isActive) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const accessSecret = process.env.ACCESS_TOKEN_SECRET;

    if (!accessSecret) {
        throw new Error("ACCESS_TOKEN_SECRET is not configured");
    }

    const accessToken = jwt.sign(
        {
            role: user.role,
        },
        accessSecret,
        {
            subject: user._id.toString(),
            expiresIn: "15m",
            algorithm: "HS256",
        }
    );

    const refreshSecret = process.env.REFRESH_TOKEN_SECRET;

    if (!refreshSecret) {
        throw new Error("REFRESH_TOKEN_SECRET is not configured");
    }

    const expiresAt = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    const session = new Session({
        user: user._id,
        expiresAt,
    });

    const refreshToken = jwt.sign(
        {
            tokenType: "refresh",
            sid: session._id.toString(),
        },
        refreshSecret,
        {
            subject: user._id.toString(),
            expiresIn: "7d",
            algorithm: "HS256",
        }
    );

    session.refreshTokenHash = hashRefreshToken(refreshToken);

    await session.save();

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isActive: user.isActive,
            createdAt: user.createdAt,
        },
        accessToken,
        refreshToken,
    };
};

// Refresh token validation

export const refreshUser = async (refreshToken: string) => {
    const secret = process.env.REFRESH_TOKEN_SECRET;
    const accessSecret = process.env.ACCESS_TOKEN_SECRET;

    if (!secret || !accessSecret) {
        throw new Error("Token secrets are not configured");
    }

    const decoded = jwt.verify(refreshToken, secret, {
        algorithms: ["HS256"],
    });

    if (
        typeof decoded === "string" ||
        decoded.tokenType !== "refresh" ||
        typeof decoded.sub !== "string" ||
        typeof decoded.sid !== "string"
    ) {
        throw new Error("INVALID_REFRESH_TOKEN");
    }

    const refreshTokenHash = hashRefreshToken(refreshToken);

    const session = await Session.findOne({
        _id: decoded.sid,
        user: decoded.sub,
        refreshTokenHash,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
    });

    if (!session) {
        throw new Error("INVALID_REFRESH_TOKEN");
    }

    const user = await User.findById(decoded.sub);

    if (!user || !user.isActive) {
        throw new Error("INVALID_REFRESH_TOKEN");
    }

    // Generate new access token
    const accessToken = jwt.sign(
        { role: user.role },
        accessSecret,
        {
            subject: user._id.toString(),
            expiresIn: "15m",
            algorithm: "HS256",
        }
    );

    // Generate new refresh token
    const newRefreshToken = jwt.sign(
        {
            tokenType: "refresh",
            sid: session._id.toString(),
        },
        secret,
        {
            subject: user._id.toString(),
            expiresIn: "7d",
            algorithm: "HS256",
        }
    );

    // Replace old refresh token hash
    session.refreshTokenHash = hashRefreshToken(newRefreshToken);
    session.expiresAt = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    await session.save();

    return {
        accessToken,
        refreshToken: newRefreshToken,
    };
};

// Logout user and revoke session
export const logoutUser = async (refreshToken: string) => {
    const secret = process.env.REFRESH_TOKEN_SECRET;

    if (!secret) {
        throw new Error("REFRESH_TOKEN_SECRET is not configured");
    }

    try {
        const decoded = jwt.verify(refreshToken, secret, {
            algorithms: ["HS256"],
        });

        if (
            typeof decoded === "string" ||
            decoded.tokenType !== "refresh" ||
            typeof decoded.sid !== "string" ||
            typeof decoded.sub !== "string"
        ) {
            return;
        }

        const refreshTokenHash = hashRefreshToken(refreshToken);

        await Session.findOneAndUpdate(
            {
                _id: decoded.sid,
                user: decoded.sub,
                refreshTokenHash,
                revokedAt: null,
            },
            {
                $set: {
                    revokedAt: new Date(),
                },
            }
        );
    } catch {
        // Invalid or expired refresh tokens need no session update.
        return;
    }
};