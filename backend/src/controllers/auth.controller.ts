import { Request, Response, NextFunction } from "express";
import { registerUser, loginUser } from "../services/auth.service";
import { registerSchema, loginSchema } from "../validators/auth.validator";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../services/token.service";
import Session from "../models/session.model";
import AppError from "../utils/AppError";
import User from "../models/user.model";


interface RefreshTokenPayload extends jwt.JwtPayload {
  id: string;
  role: string;
  sessionId: string;
  type: "refresh";
}

// Register
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validationResult = registerSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new AppError(
        "Validation failed",
        400,
        validationResult.error.issues,
      );
    }

    const { username, email, password } = validationResult.data;

    const user = await registerUser(username, email, password);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) {
      const duplicateError = error as {
        keyValue?: Record<string, unknown>;
      };

      const field = Object.keys(duplicateError.keyValue ?? {})[0] ?? "Field";

      return next(new AppError(`${field} already exists`, 409));
    }

    if (error instanceof Error && error.message === "Email already exists") {
      return next(new AppError("Email already exists", 409));
    }

    next(error);
  }
};

// Login
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validationResult = loginSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new AppError(
        "Validation failed",
        400,
        validationResult.error.issues,
      );
    }

    const { email, password } = validationResult.data;

    const { userId, user } = await loginUser(email, password);

    const sessionId = crypto.randomUUID();

    const accessToken = generateAccessToken(userId, user.role, sessionId);

    const refreshToken = generateRefreshToken(userId, user.role, sessionId);

    const refreshTokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    // console.log("Login Token Hash", refreshTokenHash);

    await Session.create({
      userId,
      sessionId,
      refreshTokenHash,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
      path: "/",
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    res.cookie("userRole", user.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      data: user,
    });
  } catch (error) {
    return next(error);
  }
};

// Refresh Token
export const refreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      throw new AppError("Refresh token is required", 401);
    }

    const decoded = verifyRefreshToken(refreshToken);

    if (typeof decoded === "string") {
      throw new AppError("Refresh token is required", 401);
    }

    const payload = decoded as RefreshTokenPayload;

    if (
      !payload.id ||
      !payload.role ||
      !payload.sessionId ||
      payload.type !== "refresh"
    ) {
      throw new AppError("Invalid refresh token payload", 401);
    }

    const session = await Session.findOne({
      sessionId: payload.sessionId,
      userId: payload.id,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      throw new AppError(
        "Session is invalid or expired. Please login again.",
        401,
      );
    }

    const incomingTokenhash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    // console.log("Incomin Token Hash", incomingTokenhash)
    // console.log("Database Token Hash", session.refreshTokenHash)

    if (incomingTokenhash !== session.refreshTokenHash) {
      throw new AppError(
        "Refresh token is expired or has already been used.",
        401,
      );
    }

    const newAccessToken = generateAccessToken(
      payload.id,
      payload.role,
      payload.sessionId,
    );

    const newRefreshToken = generateRefreshToken(
      payload.id,
      payload.role,
      payload.sessionId,
    );

    const newRefreshTokenHash = crypto
      .createHash("sha256")
      .update(newRefreshToken)
      .digest("hex");

    // session.refreshTokenHash = newRefreshTokenHash;

    const updatedSession = await Session.findOneAndUpdate(
      {
        _id: session._id,
        refreshTokenHash: incomingTokenhash,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
      },
      {
        $set: {
          refreshTokenHash: newRefreshTokenHash,
        },
      },
      {
        new: true,
      },
    );

    if (!updatedSession) {
      throw new AppError(
        "Refresh token is invalid or has already been used",
        401,
      );
    }

    // await session.save();

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
      path: "/",
    });

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

  


    return res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
    });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw new AppError("Invalid or expired token", 401);
    }
    return next(error);
  }
};

// Logout
export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      throw new AppError("Refresh token is required", 401);
    }

    const decoded = verifyRefreshToken(refreshToken);

    if (typeof decoded === "string") {
      throw new AppError("Invalid refresh token", 401);
    }

    const payload = decoded as RefreshTokenPayload;

    if (
      !payload.id ||
      !payload.role ||
      !payload.sessionId ||
      payload.type !== "refresh"
    ) {
      throw new AppError("Invalid refresh token payload", 401);
    }

    const session = await Session.findOneAndUpdate(
      {
        sessionId: payload.sessionId,
        userId: payload.id,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
      },
      {
        $set: {
          revokedAt: new Date(),
        },
      },
    );

    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    res.clearCookie("userRole", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    if (!session) {
      throw new AppError(
        "Session is invalid or expired. Please login again",
        401,
      );
    }

    return res.status(200).json({
      success: true,
      message: "User logged out successfully",
    });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw new AppError("Invalid or expired token", 401);
    }

    return next(error);
  }
};

// Get current user
export const getCurrentUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const user = await User.findById(req.user?.userId)
            .select("-password");

        if (!user) {
            throw new AppError("User not found", 404);
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });
        
    } catch (error) {
        next(error);
    }
};

// Get all users (Admin)
export const getAllUsers = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });

    } catch (error) {
        return next(error);
    }
};