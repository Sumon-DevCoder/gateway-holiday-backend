"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisaBooking = void 0;
const mongoose_1 = require("mongoose");
const visaBookingSchema = new mongoose_1.Schema({
    // User Information
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        index: true,
    },
    // Customer Information
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        maxlength: [100, "Name cannot exceed 100 characters"],
        index: true,
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
        index: true,
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"],
        trim: true,
        maxlength: [20, "Phone number cannot exceed 20 characters"],
    },
    // Visa Information
    country: {
        type: String,
        required: [true, "Country is required"],
        trim: true,
        maxlength: [100, "Country name cannot exceed 100 characters"],
        index: true,
    },
    visaType: {
        type: String,
        required: [true, "Visa type is required"],
        trim: true,
        maxlength: [100, "Visa type cannot exceed 100 characters"],
    },
    booking_type: {
        type: String,
        enum: ["query", "application"],
        default: "query",
        required: [true, "Booking type is required"],
        index: true,
    },
    numberOfPersons: {
        type: Number,
        required: [true, "Number of persons is required"],
        min: [1, "Number of persons must be at least 1"],
        max: [20, "Number of persons cannot exceed 20"],
        default: 1,
    },
    // Payment Information
    applicationFee: {
        type: Number,
        required: [true, "Application fee is required"],
        min: [0, "Application fee cannot be negative"],
        default: 100,
    },
    transactionId: {
        type: String,
        unique: true,
        sparse: true,
        index: true,
    },
    paymentStatus: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded"],
        default: "pending",
        index: true,
    },
    paymentMethod: {
        type: String,
        trim: true,
    },
    paymentGateway: {
        type: String,
        default: "SSLCommerz",
        trim: true,
    },
    // SSLCommerz Transaction Data
    sslcommerz: {
        sessionKey: String,
        GatewayPageURL: String,
        transactionId: String,
        amount: Number,
        currency: String,
        bankTransactionId: String,
        cardType: String,
        cardNo: String,
        cardIssuer: String,
        cardBrand: String,
        cardCategory: String,
        storeAmount: Number,
        validatedOn: Date,
        status: String,
        error: String,
    },
    // Booking Status
    status: {
        type: String,
        enum: ["pending", "contacted", "closed"],
        default: "pending",
        index: true,
    },
    // Security Fields
    ipAddress: {
        type: String,
        trim: true,
    },
    userAgent: {
        type: String,
        trim: true,
    },
    // Payment Timestamps
    paidAt: {
        type: Date,
    },
    contactedAt: {
        type: Date,
    },
    closedAt: {
        type: Date,
    },
}, {
    timestamps: true,
    versionKey: false,
});
// Create compound indexes for better query performance
visaBookingSchema.index({ email: 1, createdAt: -1 });
visaBookingSchema.index({ transactionId: 1, paymentStatus: 1 });
visaBookingSchema.index({ status: 1, createdAt: -1 });
visaBookingSchema.index({ paymentStatus: 1, createdAt: -1 });
visaBookingSchema.index({ booking_type: 1, status: 1 });
exports.VisaBooking = (0, mongoose_1.model)("VisaBooking", visaBookingSchema);
//# sourceMappingURL=visaBooking.model.js.map