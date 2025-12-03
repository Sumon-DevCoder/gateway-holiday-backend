"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadershipService = void 0;
const http_status_codes_1 = require("http-status-codes");
const leadership_model_1 = require("../../models/leadership.model");
const ApiError_1 = __importDefault(require("../../utils/ApiError"));
const createLeadership = async (payload) => {
    try {
        const leadership = await leadership_model_1.Leadership.create(payload);
        return leadership;
    }
    catch (error) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Failed to create leadership highlight");
    }
};
const getActiveLeadership = async () => {
    const leadership = await leadership_model_1.Leadership.findOne({ isActive: true }).sort({
        updatedAt: -1,
    });
    return leadership;
};
const getAllLeadership = async () => {
    const leadershipList = await leadership_model_1.Leadership.find().sort({ createdAt: -1 });
    return leadershipList;
};
const getLeadershipById = async (id) => {
    const leadership = await leadership_model_1.Leadership.findById(id);
    if (!leadership) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Leadership highlight not found");
    }
    return leadership;
};
const updateLeadership = async (id, payload) => {
    const leadership = await leadership_model_1.Leadership.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    });
    if (!leadership) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Leadership highlight not found");
    }
    return leadership;
};
const deleteLeadership = async (id) => {
    const leadership = await leadership_model_1.Leadership.findByIdAndDelete(id);
    if (!leadership) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Leadership highlight not found");
    }
    return leadership;
};
exports.LeadershipService = {
    createLeadership,
    getActiveLeadership,
    getAllLeadership,
    getLeadershipById,
    updateLeadership,
    deleteLeadership,
};
//# sourceMappingURL=leadership.service.js.map