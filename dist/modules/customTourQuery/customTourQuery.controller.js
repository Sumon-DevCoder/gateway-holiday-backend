"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const customTourQuery_service_1 = __importDefault(require("./customTourQuery.service"));
class CustomTourQueryController {
    constructor() {
        // Create custom tour query (Public)
        this.createCustomTourQuery = (0, catchAsync_1.default)(async (req, res) => {
            console.log("=== CREATE CUSTOM TOUR QUERY ===");
            console.log("Request body:", req.body);
            const query = await customTourQuery_service_1.default.createCustomTourQuery(req.body);
            (0, sendResponse_1.default)(res, 201, {
                success: true,
                message: "Your query has been submitted successfully! We will contact you soon.",
                data: query,
            });
        });
        // Get all custom tour queries (Admin only)
        this.getCustomTourQueries = (0, catchAsync_1.default)(async (req, res) => {
            const result = await customTourQuery_service_1.default.getCustomTourQueries(req.query);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Custom tour queries retrieved successfully",
                data: result.data,
                pagination: result.pagination,
            });
        });
        // Get custom tour query by ID (Admin only)
        this.getCustomTourQueryById = (0, catchAsync_1.default)(async (req, res) => {
            const query = await customTourQuery_service_1.default.getCustomTourQueryById(req.params.id);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Custom tour query retrieved successfully",
                data: query,
            });
        });
        // Update custom tour query (Admin only)
        this.updateCustomTourQuery = (0, catchAsync_1.default)(async (req, res) => {
            const query = await customTourQuery_service_1.default.updateCustomTourQuery(req.params.id, req.body);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Custom tour query updated successfully",
                data: query,
            });
        });
        // Delete custom tour query (Admin only)
        this.deleteCustomTourQuery = (0, catchAsync_1.default)(async (req, res) => {
            await customTourQuery_service_1.default.deleteCustomTourQuery(req.params.id);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Custom tour query deleted successfully",
            });
        });
        // Get statistics (Admin only)
        this.getCustomTourQueryStats = (0, catchAsync_1.default)(async (req, res) => {
            const stats = await customTourQuery_service_1.default.getCustomTourQueryStats();
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Statistics retrieved successfully",
                data: stats,
            });
        });
        // Get user's own custom tour queries (User only)
        this.getMyCustomTourQueries = (0, catchAsync_1.default)(async (req, res) => {
            const userId = req.user?.id;
            if (!userId) {
                return (0, sendResponse_1.default)(res, 401, {
                    success: false,
                    message: "User ID not found in request",
                });
            }
            // Get user email for matching
            const User = (await Promise.resolve().then(() => __importStar(require("../auth/auth.model")))).default;
            const user = await User.findById(userId).select("email").lean();
            const userEmail = user?.email?.toLowerCase().trim();
            const queries = await customTourQuery_service_1.default.getMyCustomTourQueries(userId, userEmail);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Your custom tour queries retrieved successfully",
                data: queries,
            });
        });
    }
}
exports.default = new CustomTourQueryController();
//# sourceMappingURL=customTourQuery.controller.js.map