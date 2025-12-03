"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const adminMiddleware_1 = __importDefault(require("../../middlewares/adminMiddleware"));
const authMiddleware_1 = __importDefault(require("../../middlewares/authMiddleware"));
const zodValidation_1 = __importDefault(require("../../middlewares/zodValidation"));
const visaBooking_controller_1 = __importDefault(require("./visaBooking.controller"));
const visaBooking_validation_1 = require("./visaBooking.validation");
const router = express_1.default.Router();
// Public routes
router.post("/", (0, zodValidation_1.default)(visaBooking_validation_1.zCreateVisaBooking), visaBooking_controller_1.default.createVisaBooking);
// Visa application route (Public)
router.post("/apply", (0, zodValidation_1.default)(visaBooking_validation_1.zCreateVisaBooking), visaBooking_controller_1.default.createVisaBooking);
// Payment callback routes (called by SSLCOMMERZ) - Public
router.post("/payment/success", visaBooking_controller_1.default.handlePaymentSuccess);
router.post("/payment/fail", visaBooking_controller_1.default.handlePaymentFail);
router.post("/payment/cancel", visaBooking_controller_1.default.handlePaymentCancel);
router.post("/payment/ipn", visaBooking_controller_1.default.handlePaymentIPN);
// These are also GET routes for browser redirects
router.get("/payment/success", visaBooking_controller_1.default.handlePaymentSuccess);
router.get("/payment/fail", visaBooking_controller_1.default.handlePaymentFail);
router.get("/payment/cancel", visaBooking_controller_1.default.handlePaymentCancel);
// Public route to get visa booking by transaction ID
router.get("/transaction/:transactionId", visaBooking_controller_1.default.getVisaBookingByTransactionId);
// User routes (require authentication but not admin)
router.use(authMiddleware_1.default);
// Get user's own visa bookings
router.get("/my-bookings", visaBooking_controller_1.default.getMyVisaBookings);
router.get("/my-bookings/:id", visaBooking_controller_1.default.getMyVisaBookingById);
// Admin only routes
router.use(adminMiddleware_1.default);
router.get("/", visaBooking_controller_1.default.getVisaBookings);
router.get("/stats", visaBooking_controller_1.default.getVisaBookingStats);
router.get("/:id", visaBooking_controller_1.default.getVisaBookingById);
router.patch("/:id", (0, zodValidation_1.default)(visaBooking_validation_1.zUpdateVisaBooking), visaBooking_controller_1.default.updateVisaBookingStatus);
router.delete("/:id", visaBooking_controller_1.default.deleteVisaBooking);
exports.default = router;
//# sourceMappingURL=visaBooking.routes.js.map