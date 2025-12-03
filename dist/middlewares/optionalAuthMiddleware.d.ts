import { NextFunction, Request, Response } from "express";
declare global {
    namespace Express {
        interface User {
            id?: string;
            role?: string;
        }
    }
}
/**
 * Optional authentication middleware
 * - If token is present and valid, sets req.user
 * - If token is missing or invalid, continues without setting req.user (no error)
 * This allows routes to work for both authenticated and unauthenticated users
 */
declare const optionalAuth: (req: Request, res: Response, next: NextFunction) => void;
export default optionalAuth;
//# sourceMappingURL=optionalAuthMiddleware.d.ts.map