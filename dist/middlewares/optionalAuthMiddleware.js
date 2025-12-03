"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = __importDefault(require("../config/env"));
/**
 * Optional authentication middleware
 * - If token is present and valid, sets req.user
 * - If token is missing or invalid, continues without setting req.user (no error)
 * This allows routes to work for both authenticated and unauthenticated users
 */
const optionalAuth = (req, res, next) => {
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
        const decoded = jsonwebtoken_1.default.verify(token, env_1.default.jwtSecret);
        // Set user if token is valid
        req.user = { id: decoded.id, role: decoded.role };
        next();
    }
    catch (error) {
        // If token is invalid, continue without setting req.user (don't throw error)
        // This allows public access even with invalid token
        next();
    }
};
exports.default = optionalAuth;
//# sourceMappingURL=optionalAuthMiddleware.js.map