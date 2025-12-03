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
exports.ContactController = void 0;
const http_status_codes_1 = require("http-status-codes");
const logger_1 = __importDefault(require("../../config/logger"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const contact_service_1 = require("./contact.service");
// Create contact and send emails
const createContact = (0, catchAsync_1.default)(async (req, res) => {
    const contactData = req.body;
    logger_1.default.info("Contact form submission received", {
        email: contactData.email,
        name: contactData.name,
    });
    const result = await contact_service_1.ContactService.sendMailAndSaveContact(contactData);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.CREATED, {
        success: true,
        message: "Contact form submitted successfully! We'll get back to you soon.",
        data: {
            id: result._id,
            name: result.name,
            email: result.email,
            submittedAt: result.createdAt,
        },
    });
});
// Get all contacts with pagination and search
const getAllContacts = (0, catchAsync_1.default)(async (req, res) => {
    const { page = "1", limit = "10", sortBy = "createdAt", sortOrder = "desc", search, } = req.query;
    // Convert string parameters to appropriate types
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);
    const sortOrderValue = sortOrder.toLowerCase() === "asc" ? "asc" : "desc";
    logger_1.default.info("Fetching contacts with filters", {
        page: pageNumber,
        limit: limitNumber,
        sortBy,
        sortOrder: sortOrderValue,
        search: search || "none",
    });
    const result = await contact_service_1.ContactService.getAllContacts(pageNumber, limitNumber, sortBy, sortOrderValue, search);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Contacts retrieved successfully",
        data: result.contacts,
        pagination: {
            page: result.currentPage,
            limit: limitNumber,
            total: result.totalContacts,
            pages: result.totalPages,
        },
    });
});
// Get contact by ID
const getContactById = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    logger_1.default.info("Fetching contact by ID", { contactId: id });
    const result = await contact_service_1.ContactService.getContactById(id);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Contact retrieved successfully",
        data: result,
    });
});
// Delete contact by ID (optional - for admin use)
const deleteContactById = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    logger_1.default.info("Deleting contact by ID", { contactId: id });
    await contact_service_1.ContactService.deleteContactById(id);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Contact deleted successfully",
        data: null,
    });
});
// Get contact statistics (optional - for admin dashboard)
const getContactStats = (0, catchAsync_1.default)(async (req, res) => {
    logger_1.default.info("Fetching contact statistics");
    const result = await contact_service_1.ContactService.getContactStats();
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Contact statistics retrieved successfully",
        data: result,
    });
});
// Get user's own contacts (User only)
const getMyContacts = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user?.id;
    logger_1.default.info("getMyContacts endpoint called", {
        userId,
        userRole: req.user?.role,
        hasUser: !!req.user,
        method: req.method,
        url: req.url,
    });
    if (!userId) {
        logger_1.default.error("getMyContacts: User ID not found in request", {
            user: req.user,
        });
        return (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.UNAUTHORIZED, {
            success: false,
            message: "User ID not found in request",
        });
    }
    // Get user email for matching
    const User = (await Promise.resolve().then(() => __importStar(require("../auth/auth.model")))).default;
    const user = await User.findById(userId).select("email").lean();
    if (!user) {
        logger_1.default.error("getMyContacts: User not found in database", { userId });
        return (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.NOT_FOUND, {
            success: false,
            message: "User not found",
        });
    }
    const userEmail = user?.email?.toLowerCase().trim();
    logger_1.default.info("User email retrieved", { userId, userEmail });
    const contacts = await contact_service_1.ContactService.getMyContacts(userId, userEmail);
    logger_1.default.info(`Returning ${contacts.length} contacts for user ${userId}`);
    (0, sendResponse_1.default)(res, http_status_codes_1.StatusCodes.OK, {
        success: true,
        message: "Your contacts retrieved successfully",
        data: contacts,
    });
});
exports.ContactController = {
    createContact,
    getAllContacts,
    getContactById,
    deleteContactById,
    getContactStats,
    getMyContacts,
};
//# sourceMappingURL=contact.controller.js.map