import { Request, Response } from "express";
export declare const DashboardController: {
    getDashboardStats: (req: Request, res: Response) => Promise<void>;
    getMonthlyRevenue: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=dashboard.controller.d.ts.map