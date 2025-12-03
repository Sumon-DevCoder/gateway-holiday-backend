import { NextFunction, Request, Response } from "express";
declare const auth: (requiredRoles?: string | string[]) => (req: Request, res: Response, next: NextFunction) => void;
export default auth;
//# sourceMappingURL=auth.d.ts.map