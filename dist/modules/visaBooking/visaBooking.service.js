"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const env_1 = __importDefault(require("../../config/env"));
const visaBooking_model_1 = require("../../models/visaBooking.model");
const ApiError_1 = __importDefault(require("../../utils/ApiError"));
const pagination_1 = __importDefault(require("../../utils/pagination"));
const SSLCommerzPayment = require("sslcommerz-lts");
// Initialize SSLCommerz
const initializeSSLCommerz = () => {
    return new SSLCommerzPayment(env_1.default.sslcommerz.storeId, env_1.default.sslcommerz.storePassword, env_1.default.sslcommerz.isLive);
};
class VisaBookingService {
    // Create visa booking and initiate payment (consistent with booking service)
    async createVisaBookingAndInitiatePayment(input, ipAddress, userAgent, userId) {
        try {
            // Generate transaction ID (consistent with booking service)
            const transactionId = `VISA_${Date.now()}_${Math.floor(Math.random() * 1000000)}`;
            // Create visa booking with payment data
            const bookingData = {
                ...input,
                applicationFee: input.applicationFee || 100,
                transactionId,
                paymentStatus: "pending",
                paymentGateway: "SSLCommerz",
                ipAddress,
                userAgent,
                sslcommerz: {
                    transactionId,
                    amount: input.applicationFee || 100,
                    currency: "BDT",
                },
            };
            // Add userId only if it exists
            if (userId) {
                bookingData.userId = new mongoose_1.Types.ObjectId(userId);
            }
            const booking = new visaBooking_model_1.VisaBooking(bookingData);
            await booking.save();
            // Prepare SSLCommerz payment data (using visa-specific URLs)
            const baseUrl = env_1.default.urls.apiUrl || `http://localhost:${env_1.default.port}`;
            const apiPrefix = env_1.default.api?.prefix || "/api";
            const sslCommerzData = {
                total_amount: bookingData.applicationFee,
                currency: "BDT",
                tran_id: transactionId,
                success_url: `${baseUrl}${apiPrefix}/visa-bookings/payment/success?tran_id=${transactionId}`,
                fail_url: `${baseUrl}${apiPrefix}/visa-bookings/payment/fail?tran_id=${transactionId}`,
                cancel_url: `${baseUrl}${apiPrefix}/visa-bookings/payment/cancel?tran_id=${transactionId}`,
                ipn_url: `${baseUrl}${apiPrefix}/visa-bookings/payment/ipn`,
                shipping_method: "NO",
                product_name: `Visa Application - ${input.country}`,
                product_category: "Visa",
                product_profile: "general",
                cus_name: input.name,
                cus_email: input.email,
                cus_add1: "N/A",
                cus_add2: "N/A",
                cus_city: "N/A",
                cus_state: "N/A",
                cus_postcode: "N/A",
                cus_country: "Bangladesh",
                cus_phone: input.phone,
                cus_fax: "N/A",
                ship_name: input.name,
                ship_add1: "N/A",
                ship_add2: "N/A",
                ship_city: "N/A",
                ship_state: "N/A",
                ship_postcode: "N/A",
                ship_country: "Bangladesh",
                value_a: booking._id?.toString(), // Visa booking ID
                value_b: input.visaType, // Visa type
                value_c: input.booking_type || "query", // Booking type
            };
            // Initialize payment with SSLCommerz (consistent with booking service)
            const sslCommerz = initializeSSLCommerz();
            const paymentSession = await sslCommerz.init(sslCommerzData);
            if (!paymentSession?.GatewayPageURL) {
                console.error("❌ SSLCommerz initialization failed:", paymentSession);
                throw new ApiError_1.default(500, "Payment gateway initialization failed");
            }
            // Update booking with payment session data
            booking.sslcommerz.sessionKey = paymentSession.sessionkey;
            booking.sslcommerz.GatewayPageURL = paymentSession.GatewayPageURL;
            await booking.save();
            return {
                booking,
                paymentUrl: paymentSession.GatewayPageURL,
                sessionKey: paymentSession.sessionkey,
            };
        }
        catch (error) {
            console.error("Error in createVisaBookingAndInitiatePayment:", error);
            throw new ApiError_1.default(500, error.message || "Failed to create visa booking");
        }
    }
    // Legacy method for backward compatibility
    async createVisaBooking(input) {
        return this.createVisaBookingAndInitiatePayment(input, "", "");
    }
    // Get all visa bookings with pagination
    async getVisaBookings(options) {
        const { page = 1, limit = 10, search, status, booking_type, country, sortBy = "createdAt", sortOrder = "desc", } = options;
        const filter = {};
        // Status filter
        if (status) {
            filter.status = status;
        }
        // Booking type filter
        if (booking_type) {
            filter.booking_type = booking_type;
        }
        // Country filter
        if (country) {
            filter.country = { $regex: country, $options: "i" };
        }
        // Search filter
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { phone: { $regex: search, $options: "i" } },
                { country: { $regex: search, $options: "i" } },
                { visaType: { $regex: search, $options: "i" } },
            ];
        }
        return await pagination_1.default.paginateWithPopulate(visaBooking_model_1.VisaBooking, filter, {
            page,
            limit,
            sort: `${sortOrder === "desc" ? "-" : ""}${sortBy}`,
            ...(search && { search }),
        }, "");
    }
    // Get visa booking by ID
    async getVisaBookingById(id) {
        const booking = await visaBooking_model_1.VisaBooking.findById(id);
        if (!booking) {
            throw new ApiError_1.default(404, "Visa booking not found");
        }
        return booking;
    }
    // Update visa booking status
    async updateVisaBookingStatus(id, input) {
        const booking = await visaBooking_model_1.VisaBooking.findById(id);
        if (!booking) {
            throw new ApiError_1.default(404, "Visa booking not found");
        }
        booking.status = input.status;
        await booking.save();
        return booking;
    }
    // Find visa booking by transaction ID (for payment callbacks)
    async findVisaBookingByTransactionId(transactionId) {
        return await visaBooking_model_1.VisaBooking.findOne({ transactionId });
    }
    // Verify payment with SSLCommerz (consistent with booking service)
    async verifyVisaBookingPayment(transactionId) {
        try {
            const sslCommerz = initializeSSLCommerz();
            // Validate payment with SSLCommerz
            const validation = await sslCommerz.validate({ tran_id: transactionId });
            // Find booking by transaction ID
            const booking = await this.findVisaBookingByTransactionId(transactionId);
            if (!booking) {
                throw new ApiError_1.default(404, "Visa booking not found for transaction ID");
            }
            // Check if payment is valid
            const isValid = validation &&
                (validation.status === "VALID" ||
                    validation.status === "VALIDATED" ||
                    (!env_1.default.sslcommerz.isLive && validation));
            if (isValid) {
                // Update booking with payment details
                booking.paymentStatus = "paid";
                booking.status = "contacted";
                booking.paidAt = new Date();
                booking.contactedAt = new Date();
                // Update SSLCommerz data
                booking.sslcommerz.status = validation?.status || "COMPLETED";
                booking.sslcommerz.validatedOn = new Date();
                booking.sslcommerz.bankTransactionId = validation?.bank_tran_id;
                booking.sslcommerz.cardType = validation?.card_type;
                booking.sslcommerz.cardNo = validation?.card_no;
                booking.sslcommerz.cardIssuer = validation?.card_issuer;
                booking.sslcommerz.cardBrand = validation?.card_brand;
                booking.sslcommerz.storeAmount = validation?.store_amount;
                // Mask card number for security
                if (booking.sslcommerz.cardNo) {
                    const cardNo = booking.sslcommerz.cardNo;
                    booking.sslcommerz.cardNo = "**** **** **** " + cardNo.slice(-4);
                }
                await booking.save();
            }
            else {
                // Mark payment as failed
                booking.paymentStatus = "failed";
                booking.status = "closed";
                booking.closedAt = new Date();
                booking.sslcommerz.error = JSON.stringify(validation);
                await booking.save();
            }
            return { booking, isValid, validation };
        }
        catch (error) {
            console.error("Error verifying visa booking payment:", error);
            throw new ApiError_1.default(500, error.message || "Failed to verify payment");
        }
    }
    // Delete visa booking
    async deleteVisaBooking(id) {
        const booking = await visaBooking_model_1.VisaBooking.findById(id);
        if (!booking) {
            throw new ApiError_1.default(404, "Visa booking not found");
        }
        const result = await visaBooking_model_1.VisaBooking.findByIdAndDelete(id);
    }
    // Get user's visa bookings
    async getUserVisaBookings(userId, query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const skip = (page - 1) * limit;
        // Build filter object
        const filter = { userId };
        // Add search filter if provided
        if (query.search) {
            filter.$or = [
                { name: { $regex: query.search, $options: "i" } },
                { email: { $regex: query.search, $options: "i" } },
                { country: { $regex: query.search, $options: "i" } },
                { visaType: { $regex: query.search, $options: "i" } },
            ];
        }
        // Add status filter if provided
        if (query.status) {
            filter.status = query.status;
        }
        // Add payment status filter if provided
        if (query.paymentStatus) {
            filter.paymentStatus = query.paymentStatus;
        }
        const [bookings, total] = await Promise.all([
            visaBooking_model_1.VisaBooking.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            visaBooking_model_1.VisaBooking.countDocuments(filter),
        ]);
        return {
            data: bookings,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        };
    }
    // Get user's specific visa booking
    async getUserVisaBookingById(bookingId, userId) {
        const booking = await visaBooking_model_1.VisaBooking.findOne({ _id: bookingId, userId });
        if (!booking) {
            throw new ApiError_1.default(404, "Visa booking not found or access denied");
        }
        return booking;
    }
    // Get statistics
    async getVisaBookingStats() {
        const [stats] = await visaBooking_model_1.VisaBooking.aggregate([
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
exports.default = new VisaBookingService();
//# sourceMappingURL=visaBooking.service.js.map