import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import env from "../config/env";

// Extend Express User interface for Passport compatibility
declare global {
  namespace Express {
    interface User {
      id?: string;
      role?: string;
    }
  }
}

interface JwtPayload {
  id: string;
  role: string;
  iat: number;
  exp: number;
}

/**
 * Optional authentication middleware
 * - If token is present and valid, sets req.user
 * - If token is missing or invalid, continues without setting req.user (no error)
 * This allows routes to work for both authenticated and unauthenticated users
 */
const optionalAuth = (req: Request, res: Response, next: NextFunction) => {
  let token;

  const authHeader = req.get("Authorization");

  if (authHeader && authHeader.startsWith("Bearer")) {
    token = authHeader.split(" ")[1];
  }

  // If no token, continue without setting req.user (public access)
  if (!token) {
    return next();
  }

  // If token exists, try to verify it
  try {
    const decoded = jwt.verify(token, env.jwtSecret) as JwtPayload;
    // Set user if token is valid
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (error) {
    // If token is invalid, continue without setting req.user (don't throw error)
    // This allows public access even with invalid token
    next();
  }
};

export default optionalAuth;

