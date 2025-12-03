"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardController = void 0;
const dashboard_service_1 = require("./dashboard.service");
exports.DashboardController = {
    getDashboardStats: async (req, res) => {
        try {
            const stats = await dashboard_service_1.DashboardService.getDashboardStats();
            res.status(200).json({
                success: true,
                message: "Dashboard statistics retrieved successfully",
                data: stats,
            });
        }
        catch (error) {
            console.error("Error fetching dashboard stats:", error);
            res.status(500).json({
                success: false,
                message: "Failed to retrieve dashboard statistics",
                error: error.message,
            });
        }
    },
    getMonthlyRevenue: async (req, res) => {
        try {
            // Get months parameter from query, default to 6
            const months = parseInt(req.query.months) || 6;
            // Validate months parameter
            if (months < 1 || months > 12) {
                return res.status(400).json({
                    success: false,
                    message: "Months parameter must be between 1 and 12",
                });
            }
            const revenueData = await dashboard_service_1.DashboardService.getMonthlyRevenueData(months);
            res.status(200).json({
                success: true,
                message: "Monthly revenue data retrieved successfully",
                data: revenueData,
            });
        }
        catch (error) {
            console.error("Error fetching monthly revenue:", error);
            res.status(500).json({
                success: false,
                message: "Failed to retrieve monthly revenue data",
                error: error.message,
            });
        }
    },
};
//# sourceMappingURL=dashboard.controller.js.map