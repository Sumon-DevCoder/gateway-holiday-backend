import { z } from "zod";

// Create visa booking validation
const createVisaBookingValidation = z.object({
  // Customer Information
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name cannot exceed 100 characters" })
    .trim(),

  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Please provide a valid email address" })
    .toLowerCase()
    .trim(),

  phone: z
    .string()
    .min(1, { message: "Phone number is required" })
    .min(10, { message: "Phone number must be at least 10 digits" })
    .max(20, { message: "Phone number cannot exceed 20 characters" })
    .trim(),

  // Visa Information
  country: z
    .string()
    .min(1, { message: "Country is required" })
    .max(100, { message: "Country name cannot exceed 100 characters" })
    .trim(),

  visaType: z
    .string()
    .min(1, { message: "Visa type is required" })
    .max(100, { message: "Visa type cannot exceed 100 characters" })
    .trim(),

  booking_type: z
    .enum(["query", "application"], {
      message: "Booking type must be either 'query' or 'application'",
    })
    .optional()
    .default("query"),

  numberOfPersons: z
    .number()
    .int({ message: "Number of persons must be a whole number" })
    .min(1, { message: "Number of persons must be at least 1" })
    .max(20, { message: "Number of persons cannot exceed 20" })
    .default(1),

  // Payment Information
  applicationFee: z
    .number()
    .min(0, { message: "Application fee cannot be negative" })
    .optional()
    .default(100),

  // User Information (optional)
  userId: z.string().optional(),
});

// Update visa booking validation (mainly for status update)
const updateVisaBookingValidation = z.object({
  status: z.enum(["pending", "contacted", "closed"], {
    message: "Status must be one of: pending, contacted, closed",
  }),
});

export const zCreateVisaBooking = z.object({
  body: createVisaBookingValidation,
});

export const zUpdateVisaBooking = z.object({
  body: updateVisaBookingValidation,
});
