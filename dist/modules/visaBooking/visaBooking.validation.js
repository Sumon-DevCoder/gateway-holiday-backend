"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.zUpdateVisaBooking = exports.zCreateVisaBooking = void 0;
const zod_1 = require("zod");
// Create visa booking validation
const createVisaBookingValidation = zod_1.z.object({
    // Customer Information
    name: zod_1.z
        .string()
        .min(1, { message: "Name is required" })
        .min(2, { message: "Name must be at least 2 characters" })
        .max(100, { message: "Name cannot exceed 100 characters" })
        .trim(),
    email: zod_1.z
        .string()
        .min(1, { message: "Email is required" })
        .email({ message: "Please provide a valid email address" })
        .toLowerCase()
        .trim(),
    phone: zod_1.z
        .string()
        .min(1, { message: "Phone number is required" })
        .min(10, { message: "Phone number must be at least 10 digits" })
        .max(20, { message: "Phone number cannot exceed 20 characters" })
        .trim(),
    // Visa Information
    country: zod_1.z
        .string()
        .min(1, { message: "Country is required" })
        .max(100, { message: "Country name cannot exceed 100 characters" })
        .trim(),
    visaType: zod_1.z
        .string()
        .min(1, { message: "Visa type is required" })
        .max(100, { message: "Visa type cannot exceed 100 characters" })
        .trim(),
    booking_type: zod_1.z
        .enum(["query", "application"], {
        message: "Booking type must be either 'query' or 'application'",
    })
        .optional()
        .default("query"),
    numberOfPersons: zod_1.z
        .number()
        .int({ message: "Number of persons must be a whole number" })
        .min(1, { message: "Number of persons must be at least 1" })
        .max(20, { message: "Number of persons cannot exceed 20" })
        .default(1),
    // Payment Information
    applicationFee: zod_1.z
        .number()
        .min(0, { message: "Application fee cannot be negative" })
        .optional()
        .default(100),
    // User Information (optional)
    userId: zod_1.z.string().optional(),
});
// Update visa booking validation (mainly for status update)
const updateVisaBookingValidation = zod_1.z.object({
    status: zod_1.z.enum(["pending", "contacted", "closed"], {
        message: "Status must be one of: pending, contacted, closed",
    }),
});
exports.zCreateVisaBooking = zod_1.z.object({
    body: createVisaBookingValidation,
});
exports.zUpdateVisaBooking = zod_1.z.object({
    body: updateVisaBookingValidation,
});
//# sourceMappingURL=visaBooking.validation.js.map