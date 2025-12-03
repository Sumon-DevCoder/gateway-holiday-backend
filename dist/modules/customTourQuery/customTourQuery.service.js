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
const customTourQuery_model_1 = require("../../models/customTourQuery.model");
const ApiError_1 = __importDefault(require("../../utils/ApiError"));
const pagination_1 = __importDefault(require("../../utils/pagination"));
class CustomTourQueryService {
    // Create custom tour query
    async createCustomTourQuery(input) {
        const query = new customTourQuery_model_1.CustomTourQuery(input);
        await query.save();
        return query;
    }
    // Get all custom tour queries with pagination
    async getCustomTourQueries(options) {
        const { page = 1, limit = 10, search, status, sortBy = "createdAt", sortOrder = "desc", } = options;
        const filter = {};
        // Status filter
        if (status) {
            filter.status = status;
        }
        // Search filter
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { phone: { $regex: search, $options: "i" } },
                { tourTitle: { $regex: search, $options: "i" } },
            ];
        }
        return await pagination_1.default.paginateWithPopulate(customTourQuery_model_1.CustomTourQuery, filter, {
            page,
            limit,
            sort: `${sortOrder === "desc" ? "-" : ""}${sortBy}`,
            ...(search && { search }),
        }, "tourId");
    }
    // Get custom tour query by ID
    async getCustomTourQueryById(id) {
        const query = await customTourQuery_model_1.CustomTourQuery.findById(id).populate("tourId");
        if (!query) {
            throw new ApiError_1.default(404, "Custom tour query not found");
        }
        return query;
    }
    // Update custom tour query
    async updateCustomTourQuery(id, input) {
        const query = await customTourQuery_model_1.CustomTourQuery.findById(id);
        if (!query) {
            throw new ApiError_1.default(404, "Custom tour query not found");
        }
        Object.assign(query, input);
        await query.save();
        return query;
    }
    // Delete custom tour query
    async deleteCustomTourQuery(id) {
        const query = await customTourQuery_model_1.CustomTourQuery.findById(id);
        if (!query) {
            throw new ApiError_1.default(404, "Custom tour query not found");
        }
        await customTourQuery_model_1.CustomTourQuery.findByIdAndDelete(id);
    }
    // Get user's own custom tour queries by email
    async getMyCustomTourQueries(userId, userEmail) {
        if (!userId || userId.trim() === "") {
            throw new ApiError_1.default(400, "User ID is required");
        }
        // Get user email if not provided
        let email = userEmail;
        if (!email) {
            const User = (await Promise.resolve().then(() => __importStar(require("../auth/auth.model")))).default;
            const user = await User.findById(userId).select("email").lean();
            if (!user || !user.email) {
                throw new ApiError_1.default(404, "User not found");
            }
            email = user.email.toLowerCase().trim();
        }
        else {
            email = email.toLowerCase().trim();
        }
        // Match by email (case-insensitive)
        const emailRegex = new RegExp(`^${email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
        const queries = await customTourQuery_model_1.CustomTourQuery.find({ email: emailRegex })
            .sort({ createdAt: -1 })
            .lean();
        return queries;
    }
    // Get statistics
    async getCustomTourQueryStats() {
        const [stats] = await customTourQuery_model_1.CustomTourQuery.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: 1 },
                    pending: {
                        $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] },
                    },
                    contacted: {
                        $sum: { $cond: [{ $eq: ["$status", "contacted"] }, 1, 0] },
                    },
                    closed: {
                        $sum: { $cond: [{ $eq: ["$status", "closed"] }, 1, 0] },
                    },
                },
            },
        ]);
        return stats || { total: 0, pending: 0, contacted: 0, closed: 0 };
    }
}
exports.default = new CustomTourQueryService();
//# sourceMappingURL=customTourQuery.service.js.map