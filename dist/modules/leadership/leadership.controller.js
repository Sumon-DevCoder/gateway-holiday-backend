"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadershipController = void 0;
const http_status_codes_1 = require("http-status-codes");
const ApiError_1 = __importDefault(require("../../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const leadership_service_1 = require("./leadership.service");
const getActiveLeadership = (0, catchAsync_1.default)(async (_req, res) => {
    const leadership = await leadership_service_1.LeadershipService.getActiveLeadership();
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Leadership highlight retrieved successfully",
        data: leadership,
    });
});
const getAllLeadership = (0, catchAsync_1.default)(async (_req, res) => {
    const leadershipList = await leadership_service_1.LeadershipService.getAllLeadership();
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Leadership highlights retrieved successfully",
        data: leadershipList,
    });
});
const getLeadershipById = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Leadership ID is required");
    }
    const leadership = await leadership_service_1.LeadershipService.getLeadershipById(id);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Leadership highlight retrieved successfully",
        data: leadership,
    });
});
const normalizeBoolean = (value) => {
    if (value === undefined)
        return undefined;
    if (typeof value === "boolean")
        return value;
    if (typeof value === "string") {
        const trimmed = value.trim().toLowerCase();
        if (trimmed === "true")
            return true;
        if (trimmed === "false")
            return false;
    }
    return undefined;
};
const createLeadership = (0, catchAsync_1.default)(async (req, res) => {
    const { name, designation, quote, imageAlt, isActive } = req.body;
    let imageUrl = req.body.image;
    if (req.file?.path && req.file.path.trim() !== "") {
        imageUrl = req.file.path;
    }
    if (!imageUrl) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Leadership image is required");
    }
    const normalizedIsActive = normalizeBoolean(isActive);
    const payload = {
        name,
        designation,
        quote,
        image: imageUrl,
        imageAlt,
        ...(normalizedIsActive !== undefined && { isActive: normalizedIsActive }),
    };
    const leadership = await leadership_service_1.LeadershipService.createLeadership(payload);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.CREATED, {
        success: true,
        message: "Leadership highlight created successfully",
        data: leadership,
    });
});
const updateLeadership = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Leadership ID is required");
    }
    const { name, designation, quote, imageAlt, isActive } = req.body;
    const normalizedIsActive = normalizeBoolean(isActive);
    const payload = {
        name,
        designation,
        quote,
        imageAlt,
        ...(normalizedIsActive !== undefined && { isActive: normalizedIsActive }),
    };
    if (req.file?.path && req.file.path.trim() !== "") {
        payload.image = req.file.path;
    }
    else if (typeof req.body.image === "string" && req.body.image.trim() !== "") {
        payload.image = req.body.image;
    }
    const leadership = await leadership_service_1.LeadershipService.updateLeadership(id, payload);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Leadership highlight updated successfully",
        data: leadership,
    });
});
const deleteLeadership = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Leadership ID is required");
    }
    const leadership = await leadership_service_1.LeadershipService.deleteLeadership(id);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Leadership highlight deleted successfully",
        data: leadership,
    });
});
exports.LeadershipController = {
    getActiveLeadership,
    getAllLeadership,
    getLeadershipById,
    createLeadership,
    updateLeadership,
    deleteLeadership,
};
//# sourceMappingURL=leadership.controller.js.map