"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsletterRoutes = void 0;
const express_1 = require("express");
const user_1 = require("../../enums/user");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const zodValidation_1 = __importDefault(require("../../middlewares/zodValidation"));
const newsletter_controller_1 = require("./newsletter.controller");
const newsletter_validation_1 = require("./newsletter.validation");
const router = (0, express_1.Router)();
/**
 * @route POST /api/newsletter/subscribe
 * @desc Subscribe to newsletter
 * @access Public
 */
router.post("/subscribe", (0, zodValidation_1.default)(newsletter_validation_1.NewsletterValidation.subscribeNewsletterValidation), newsletter_controller_1.NewsletterController.subscribeNewsletter);
/**
 * @route GET /api/newsletter/all
 * @desc Get all newsletter subscribers with pagination and search
 * @access Private (Admin only)
 * @query page, limit, sortBy, sortOrder, search
 */
router.get("/all", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), newsletter_controller_1.NewsletterController.getAllSubscribers);
/**
 * @route GET /api/newsletter/stats
 * @desc Get newsletter statistics for admin dashboard
 * @access Private (Admin only)
 */
router.get("/stats", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), newsletter_controller_1.NewsletterController.getNewsletterStats);
/**
 * @route GET /api/newsletter/:id
 * @desc Get subscriber by ID
 * @access Private (Admin only)
 */
router.get("/:id", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), (0, zodValidation_1.default)(newsletter_validation_1.NewsletterValidation.getSubscriberByIdValidation), newsletter_controller_1.NewsletterController.getSubscriberById);
/**
 * @route DELETE /api/newsletter/:id
 * @desc Delete subscriber by ID
 * @access Private (Admin only)
 */
router.delete("/:id", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), (0, zodValidation_1.default)(newsletter_validation_1.NewsletterValidation.getSubscriberByIdValidation), newsletter_controller_1.NewsletterController.deleteSubscriberById);
exports.NewsletterRoutes = router;
//# sourceMappingURL=newsletter.routes.js.map