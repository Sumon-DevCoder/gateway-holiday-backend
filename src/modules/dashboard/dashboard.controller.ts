import { Request, Response } from "express";
import { DashboardService } from "./dashboard.service";

export const DashboardController = {
  getDashboardStats: async (req: Request, res: Response) => {
    try {
      const stats = await DashboardService.getDashboardStats();

      res.status(200).json({
        success: true,
        message: "Dashboard statistics retrieved successfully",
        data: stats,
      });
    } catch (error: any) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({
        success: false,
        message: "Failed to retrieve dashboard statistics",
        error: error.message,
      });
    }
  },

  getMonthlyRevenue: async (req: Request, res: Response) => {
    try {
      // Get months parameter from query, default to 6
      const months = parseInt(req.query.months as string) || 6;

      // Validate months parameter
      if (months < 1 || months > 12) {
        return res.status(400).json({
          success: false,
          message: "Months parameter must be between 1 and 12",
        });
      }

      const revenueData = await DashboardService.getMonthlyRevenueData(months);

      res.status(200).json({
        success: true,
        message: "Monthly revenue data retrieved successfully",
        data: revenueData,
      });
    } catch (error: any) {
      console.error("Error fetching monthly revenue:", error);
      res.status(500).json({
        success: false,
        message: "Failed to retrieve monthly revenue data",
        error: error.message,
      });
    }
  },
};
