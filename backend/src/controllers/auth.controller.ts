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

interface refreshTokenPayload extends jwt.JwtPayload {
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
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.issues,
      });
    }

    const { username, email, password } = validationResult.data;

    const user = await registerUser(username, email, password);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];

      return res.status(409).json({
        success: false,
        message: `${field} already exists`,
      });
    }

    if (error instanceof Error && error.message === "Email already exists") {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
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
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.issues,
      });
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

    await Session.create({
      userId,
      sessionId,
      refreshTokenHash,
      expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    });

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      data: user,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Invalid email or password"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    console.log(error);

    next(error);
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
      return res.status(401).json({
        success: false,
        message: "Refersh token is required",
      });
    }

    const decoded = verifyRefreshToken(refreshToken);

    if (typeof decoded === "string") {
      return res.status(401).json({
        success: false,
        message: "Invalid refresh token",
      });
    }

    const payload = decoded as refreshTokenPayload;

    if (
      !payload.id ||
      !payload.role ||
      !payload.sessionId ||
      payload.type !== "refresh"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid refresh token payload",
      });
    }

    const session = await Session.findOne({
      sessionId: payload.sessionId,
      userId: payload.userId,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Session is invalid or expired. Please login again.",
      });
    }

    const incomingTokenhash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    if (incomingTokenhash !== session.refreshTokenHash) {
      return res.status(401).json({
        success: false,
        message: "Refresh token is expired or has already been used.",
      });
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

    session.refreshTokenHash = newRefreshTokenHash;

    await session.save();
  } catch (error) {
    next(error);
  }
};
