"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsletterController = void 0;
const http_status_codes_1 = require("http-status-codes");
const logger_1 = __importDefault(require("../../config/logger"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const newsletter_service_1 = require("./newsletter.service");
// Subscribe to newsletter
const subscribeNewsletter = (0, catchAsync_1.default)(async (req, res) => {
    const { email } = req.body;
    const ipAddress = req.ip || req.socket.remoteAddress;
    logger_1.default.info("Newsletter subscription request received", {
        email,
        ipAddress,
    });
    const result = await newsletter_service_1.NewsletterService.subscribeToNewsletter(email, ipAddress);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.CREATED, {
        success: true,
        message: "Thank you for subscribing! You'll receive the latest travel deals and updates.",
        data: {
            id: result._id,
            email: result.email,
            createdAt: result.createdAt,
        },
    });
});
// Get all newsletter subscribers with pagination and search
const getAllSubscribers = (0, catchAsync_1.default)(async (req, res) => {
    const { page = "1", limit = "10", sortBy = "createdAt", sortOrder = "desc", search, } = req.query;
    // Convert string parameters to appropriate types
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);
    const sortOrderValue = sortOrder.toLowerCase() === "asc" ? "asc" : "desc";
    logger_1.default.info("Fetching newsletter subscribers with filters", {
        page: pageNumber,
        limit: limitNumber,
        sortBy,
        sortOrder: sortOrderValue,
        search: search || "none",
    });
    const result = await newsletter_service_1.NewsletterService.getAllSubscribers(pageNumber, limitNumber, sortBy, sortOrderValue, search);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Newsletter subscribers retrieved successfully",
        data: result.subscribers,
        pagination: {
            page: result.currentPage,
            limit: limitNumber,
            total: result.totalSubscribers,
            pages: result.totalPages,
        },
    });
});
// Get subscriber by ID
const getSubscriberById = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    logger_1.default.info("Fetching subscriber by ID", { subscriberId: id });
    const result = await newsletter_service_1.NewsletterService.getSubscriberById(id);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Subscriber retrieved successfully",
        data: result,
    });
});
// Delete subscriber by ID
const deleteSubscriberById = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    logger_1.default.info("Deleting subscriber by ID", { subscriberId: id });
    await newsletter_service_1.NewsletterService.deleteSubscriberById(id);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Subscriber deleted successfully",
        data: null,
    });
});
// Get newsletter statistics
const getNewsletterStats = (0, catchAsync_1.default)(async (req, res) => {
    logger_1.default.info("Fetching newsletter statistics");
    const result = await newsletter_service_1.NewsletterService.getNewsletterStats();
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Newsletter statistics retrieved successfully",
        data: result,
    });
});
exports.NewsletterController = {
    subscribeNewsletter,
    getAllSubscribers,
    getSubscriberById,
    deleteSubscriberById,
    getNewsletterStats,
};
//# sourceMappingURL=newsletter.controller.js.map