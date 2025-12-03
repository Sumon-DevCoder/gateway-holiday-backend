"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const authMiddleware_1 = __importDefault(require("./authMiddleware"));
const auth = (requiredRoles) => {
    return (req, res, next) => {
        // First check if user is authenticated
        (0, authMiddleware_1.default)(req, res, (err) => {
            if (err) {
                return next(err);
            }
            // If no specific role required, just check authentication
            if (!requiredRoles) {
                return next();
            }
            // Convert single role to array for consistent handling
            const rolesArray = Array.isArray(requiredRoles)
                ? requiredRoles
                : [requiredRoles];
            // Check if user has any of the required roles
            if (!rolesArray.includes(req.user?.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied. Insufficient permissions.",
                });
            }
            next();
        });
    };
};
exports.default = auth;
//# sourceMappingURL=auth.js.map