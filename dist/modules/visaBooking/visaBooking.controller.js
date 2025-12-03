"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = __importDefault(require("../../config/env"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const visaBooking_service_1 = __importDefault(require("./visaBooking.service"));
class VisaBookingController {
    constructor() {
        // Create visa booking (Public)
        this.createVisaBooking = (0, catchAsync_1.default)(async (req, res) => {
            const ipAddress = req.ip || req.connection.remoteAddress || "";
            const userAgent = req.get("User-Agent") || "";
            const userId = req.body.userId; // Get userId from request body
            const result = await visaBooking_service_1.default.createVisaBookingAndInitiatePayment(req.body, ipAddress, userAgent, userId);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Visa booking created successfully. Redirecting to payment gateway...",
                data: result,
            });
        });
        // Get all visa bookings (Admin only)
        this.getVisaBookings = (0, catchAsync_1.default)(async (req, res) => {
            const result = await visaBooking_service_1.default.getVisaBookings(req.query);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Visa bookings retrieved successfully",
                data: result.data,
                pagination: result.pagination,
            });
        });
        // Get visa booking by ID (Admin only)
        this.getVisaBookingById = (0, catchAsync_1.default)(async (req, res) => {
            const booking = await visaBooking_service_1.default.getVisaBookingById(req.params.id);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Visa booking retrieved successfully",
                data: booking,
            });
        });
        // Update visa booking status (Admin only)
        this.updateVisaBookingStatus = (0, catchAsync_1.default)(async (req, res) => {
            const booking = await visaBooking_service_1.default.updateVisaBookingStatus(req.params.id, req.body);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Visa booking status updated successfully",
                data: booking,
            });
        });
        // Delete visa booking (Admin only)
        this.deleteVisaBooking = (0, catchAsync_1.default)(async (req, res) => {
            await visaBooking_service_1.default.deleteVisaBooking(req.params.id);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Visa booking deleted successfully",
            });
        });
        // Get statistics (Admin only)
        this.getVisaBookingStats = (0, catchAsync_1.default)(async (req, res) => {
            const stats = await visaBooking_service_1.default.getVisaBookingStats();
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Statistics retrieved successfully",
                data: stats,
            });
        });
        // Get visa booking by transaction ID (Public)
        this.getVisaBookingByTransactionId = (0, catchAsync_1.default)(async (req, res) => {
            const { transactionId } = req.params;
            if (!transactionId) {
                return (0, sendResponse_1.default)(res, 400, {
                    success: false,
                    message: "Transaction ID is required",
                });
            }
            const booking = await visaBooking_service_1.default.findVisaBookingByTransactionId(transactionId);
            if (!booking) {
                return (0, sendResponse_1.default)(res, 404, {
                    success: false,
                    message: `Visa booking not found for transaction ID: ${transactionId}`,
                });
            }
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Visa booking retrieved successfully",
                data: booking,
            });
        });
        // Get user's own visa bookings
        this.getMyVisaBookings = (0, catchAsync_1.default)(async (req, res) => {
            const userId = req.user?.id;
            if (!userId) {
                return (0, sendResponse_1.default)(res, 401, {
                    success: false,
                    message: "User not authenticated",
                });
            }
            const result = await visaBooking_service_1.default.getUserVisaBookings(userId, req.query);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Your visa bookings retrieved successfully",
                data: result.data,
                pagination: result.pagination,
            });
        });
        // Get user's specific visa booking
        this.getMyVisaBookingById = (0, catchAsync_1.default)(async (req, res) => {
            const { id } = req.params;
            const userId = req.user?.id;
            if (!userId) {
                return (0, sendResponse_1.default)(res, 401, {
                    success: false,
                    message: "User not authenticated",
                });
            }
            if (!id) {
                return (0, sendResponse_1.default)(res, 400, {
                    success: false,
                    message: "Booking ID is required",
                });
            }
            const booking = await visaBooking_service_1.default.getUserVisaBookingById(id, userId);
            (0, sendResponse_1.default)(res, 200, {
                success: true,
                message: "Visa booking retrieved successfully",
                data: booking,
            });
        });
        // Payment callback handlers (consistent with booking service)
        this.handlePaymentSuccess = (0, catchAsync_1.default)(async (req, res) => {
            // SSLCommerz can send data in both body and query, merge them
            const callbackData = { ...req.body, ...req.query };
            const transactionId = callbackData.tran_id;
            if (!transactionId) {
                console.error("❌ No transaction ID in callback data");
                const frontendUrl = env_1.default.cors.origin || "http://localhost:3000";
                return res.redirect(`${frontendUrl}/visa/payment/fail?error=no_transaction_id`);
            }
            try {
                // Verify payment with SSLCommerz (consistent with booking service)
                const result = await visaBooking_service_1.default.verifyVisaBookingPayment(transactionId);
                if (result.isValid) {
                    const frontendUrl = env_1.default.cors.origin || "http://localhost:3000";
                    return res.redirect(`${frontendUrl}/visa/payment/success?tran_id=${transactionId}`);
                }
                else {
                    const frontendUrl = env_1.default.cors.origin || "http://localhost:3000";
                    return res.redirect(`${frontendUrl}/visa/payment/fail?error=verification_failed`);
                }
            }
            catch (error) {
                console.error("Error processing payment success:", error);
                const frontendUrl = env_1.default.cors.origin || "http://localhost:3000";
                return res.redirect(`${frontendUrl}/visa/payment/fail?error=processing_error`);
            }
        });
        this.handlePaymentFail = (0, catchAsync_1.default)(async (req, res) => {
            const callbackData = { ...req.body, ...req.query };
            const transactionId = callbackData.tran_id;
            if (transactionId) {
                // Update booking status to closed (payment failed)
                try {
                    const booking = await visaBooking_service_1.default.findVisaBookingByTransactionId(transactionId);
                    if (booking) {
                        await visaBooking_service_1.default.updateVisaBookingStatus(booking._id.toString(), { status: "closed" });
                    }
                }
                catch (error) {
                    console.error("Error updating failed payment status:", error);
                }
            }
            const frontendUrl = env_1.default.cors.origin || "http://localhost:3000";
            return res.redirect(`${frontendUrl}/visa/payment/fail?error=payment_failed`);
        });
        this.handlePaymentCancel = (0, catchAsync_1.default)(async (req, res) => {
            const callbackData = { ...req.body, ...req.query };
            const frontendUrl = env_1.default.cors.origin || "http://localhost:3000";
            return res.redirect(`${frontendUrl}/visa/payment/cancel?error=payment_cancelled`);
        });
        this.handlePaymentIPN = (0, catchAsync_1.default)(async (req, res) => {
            const callbackData = { ...req.body, ...req.query };
            const transactionId = callbackData.tran_id;
            if (!transactionId) {
                console.error("❌ No transaction ID in IPN callback data");
                return res.status(400).json({ error: "No transaction ID" });
            }
            try {
                // Verify payment with SSLCommerz
                const result = await visaBooking_service_1.default.verifyVisaBookingPayment(transactionId);
                if (result.isValid) {
                    return res.status(200).json({ status: "success" });
                }
                else {
                    return res.status(400).json({ status: "failed" });
                }
            }
            catch (error) {
                console.error("Error processing IPN callback:", error);
                return res.status(500).json({ error: "Internal server error" });
            }
        });
    }
}
exports.default = new VisaBookingController();
//# sourceMappingURL=visaBooking.controller.js.map