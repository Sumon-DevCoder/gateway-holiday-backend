import { NextFunction, Request, Response } from "express";
import authMiddleware from "./authMiddleware";

const auth = (requiredRoles?: string | string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // First check if user is authenticated
    authMiddleware(req, res, (err) => {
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
      if (!rolesArray.includes(req.user?.role as string)) {
        return res.status(403).json({
          success: false,
          message: "Access denied. Insufficient permissions.",
        });
      }

      next();
    });
  };
};

export default auth;
