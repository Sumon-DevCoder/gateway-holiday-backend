"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsletterService = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const logger_1 = __importDefault(require("../../config/logger"));
const newsletter_model_1 = require("../../models/newsletter.model");
const ApiError_1 = __importDefault(require("../../utils/ApiError"));
// Subscribe to newsletter
const subscribeToNewsletter = async (email, ipAddress) => {
    try {
        // Check if email already exists
        const existingSubscriber = await newsletter_model_1.Newsletter.findOne({ email });
        if (existingSubscriber) {
            throw new ApiError_1.default(http_status_codes_1.default.CONFLICT, "This email is already subscribed to our newsletter");
        }
        // Create new subscription
        const newSubscriber = await newsletter_model_1.Newsletter.create({ email });
        logger_1.default.info("New newsletter subscription created", { email });
        return newSubscriber;
    }
    catch (error) {
        logger_1.default.error("Error in subscribeToNewsletter:", error);
        if (error.name === "ValidationError") {
            throw new ApiError_1.default(http_status_codes_1.default.BAD_REQUEST, "Validation failed: " + error.message);
        }
        if (error instanceof ApiError_1.default) {
            throw error;
        }
        if (error.code === 11000) {
            throw new ApiError_1.default(http_status_codes_1.default.CONFLICT, "This email is already subscribed");
        }
        throw new ApiError_1.default(http_status_codes_1.default.INTERNAL_SERVER_ERROR, "Failed to subscribe to newsletter");
    }
};
// Get all newsletter subscribers with pagination and search
const getAllSubscribers = async (page = 1, limit = 10, sortBy = "createdAt", sortOrder = "desc", search) => {
    try {
        // Validate pagination parameters
        const pageNumber = Math.max(1, page);
        const limitNumber = Math.max(1, Math.min(100, limit)); // Max 100 items per page
        const skip = (pageNumber - 1) * limitNumber;
        // Build search query
        let searchQuery = {};
        // Add search filter
        if (search && search.trim()) {
            const searchRegex = new RegExp(search.trim(), "i");
            searchQuery = { email: { $regex: searchRegex } };
        }
        // Build sort object
        const sortObject = {};
        sortObject[sortBy] = sortOrder === "asc" ? 1 : -1;
        // Execute queries in parallel
        const [subscribers, totalSubscribers] = await Promise.all([
            newsletter_model_1.Newsletter.find(searchQuery)
                .sort(sortObject)
                .skip(skip)
                .limit(limitNumber)
                .lean(),
            newsletter_model_1.Newsletter.countDocuments(searchQuery),
        ]);
        // Calculate pagination info
        const totalPages = Math.ceil(totalSubscribers / limitNumber);
        const hasNextPage = pageNumber < totalPages;
        const hasPrevPage = pageNumber > 1;
        logger_1.default.info("Newsletter subscribers retrieved successfully", {
            count: subscribers.length,
            totalSubscribers,
            page: pageNumber,
        });
        return {
            subscribers,
            totalSubscribers,
            totalPages,
            currentPage: pageNumber,
            hasNextPage,
            hasPrevPage,
        };
    }
    catch (error) {
        logger_1.default.error("Error in getAllSubscribers:", error);
        throw new ApiError_1.default(http_status_codes_1.default.INTERNAL_SERVER_ERROR, "Failed to retrieve newsletter subscribers");
    }
};
// Get subscriber by ID
const getSubscriberById = async (subscriberId) => {
    try {
        const subscriber = await newsletter_model_1.Newsletter.findById(subscriberId).lean();
        if (!subscriber) {
            throw new ApiError_1.default(http_status_codes_1.default.NOT_FOUND, "Subscriber not found");
        }
        logger_1.default.info("Subscriber retrieved successfully", { subscriberId });
        return subscriber;
    }
    catch (error) {
        logger_1.default.error("Error in getSubscriberById:", error);
        if (error.name === "CastError") {
            throw new ApiError_1.default(http_status_codes_1.default.BAD_REQUEST, "Invalid subscriber ID format");
        }
        if (error instanceof ApiError_1.default) {
            throw error;
        }
        throw new ApiError_1.default(http_status_codes_1.default.INTERNAL_SERVER_ERROR, "Failed to retrieve subscriber");
    }
};
// Delete subscriber by ID
const deleteSubscriberById = async (subscriberId) => {
    try {
        const deletedSubscriber = await newsletter_model_1.Newsletter.findByIdAndDelete(subscriberId);
        if (!deletedSubscriber) {
            throw new ApiError_1.default(http_status_codes_1.default.NOT_FOUND, "Subscriber not found");
        }
        logger_1.default.info("Subscriber deleted successfully", { subscriberId });
    }
    catch (error) {
        logger_1.default.error("Error in deleteSubscriberById:", error);
        if (error.name === "CastError") {
            throw new ApiError_1.default(http_status_codes_1.default.BAD_REQUEST, "Invalid subscriber ID format");
        }
        if (error instanceof ApiError_1.default) {
            throw error;
        }
        throw new ApiError_1.default(http_status_codes_1.default.INTERNAL_SERVER_ERROR, "Failed to delete subscriber");
    }
};
// Get newsletter statistics
const getNewsletterStats = async () => {
    try {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfWeek = new Date(startOfDay);
        startOfWeek.setDate(startOfDay.getDate() - startOfDay.getDay());
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const [totalSubscribers, todaySubscribers, weekSubscribers, monthSubscribers,] = await Promise.all([
            newsletter_model_1.Newsletter.countDocuments(),
            newsletter_model_1.Newsletter.countDocuments({ createdAt: { $gte: startOfDay } }),
            newsletter_model_1.Newsletter.countDocuments({ createdAt: { $gte: startOfWeek } }),
            newsletter_model_1.Newsletter.countDocuments({ createdAt: { $gte: startOfMonth } }),
        ]);
        return {
            totalSubscribers,
            todaySubscribers,
            weekSubscribers,
            monthSubscribers,
        };
    }
    catch (error) {
        logger_1.default.error("Error in getNewsletterStats:", error);
        throw new ApiError_1.default(http_status_codes_1.default.INTERNAL_SERVER_ERROR, "Failed to retrieve newsletter statistics");
    }
};
exports.NewsletterService = {
    subscribeToNewsletter,
    getAllSubscribers,
    getSubscriberById,
    deleteSubscriberById,
    getNewsletterStats,
};
//# sourceMappingURL=newsletter.service.js.map