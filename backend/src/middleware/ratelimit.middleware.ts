import dotenv from 'dotenv'
import rateLimit from "express-rate-limit";

dotenv.config()

export const apiLimiter = rateLimit({
  windowMs: Number(process.env.API_RATE_WINDOW), // 15 minutes
  limit: Number(process.env.API_RATE_LIMIT), // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive

  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Too many requests, Please try again later",
    });
  },
});

export const loginLimiter = rateLimit({
  windowMs: Number(process.env.LOGIN_RATE_WINDOW), // 15 minutes
  limit: Number(process.env.LOGIN_RATE_LIMIT), // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive

  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Too many requests, Please try again later",
    });
  },
});

export const registerLimiter = rateLimit({
  windowMs: Number(process.env.REGISTER_RATE_WINDOW), // 15 minutes
  limit: Number(process.env.REGISTER_RATE_LIMIT), // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive

  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Too many requests, Please try again later",
    });
  },
});

export const logoutLimiter = rateLimit({
  windowMs: Number(process.env.LOGOUT_RATE_WINDOW), // 15 minutes
  limit: Number(process.env.LOGOUT_RATE_LIMIT), // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive

  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Too many requests, Please try again later",
    });
  },
});

export const refreshTokenLimiter = rateLimit({
  windowMs: Number(process.env.REFRESH_TOKEN_RATE_WINDOW), // 15 minutes
  limit: Number(process.env.REFRESH_TOKEN_RATE_LIMIT), // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive

  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Too many requests, Please try again later",
    });
  },
});