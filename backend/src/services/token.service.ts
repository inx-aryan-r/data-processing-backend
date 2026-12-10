import jwt from "jsonwebtoken";

export function generateAccessToken(
  userId: string,
  role: string,
  sessionId: string,
) {
  return jwt.sign(
    {
      id: userId,
      role,
      sessionId,
      type: "access",
    },
    process.env.ACCESS_TOKEN_SECRET!,
    {
      expiresIn: process.env
        .ACCESS_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"],
    },
  );
}

export function generateRefreshToken(
  userId: string,
  role: string,
  sessionId: string,
) {
  return jwt.sign(
    {
      id: userId,
      role,
      sessionId,
      type: "refresh",
    },
    process.env.REFRESH_TOKEN_SECRET!,
    {
      expiresIn: process.env
        .REFRESH_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"],
    },
  );
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!);
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET!);
}
