import express from "express";
import adminMiddleware from "../../middlewares/adminMiddleware";
import authMiddleware from "../../middlewares/authMiddleware";
import optionalAuthMiddleware from "../../middlewares/optionalAuthMiddleware";
import validateRequest from "../../middlewares/zodValidation";
import { BookingController } from "./booking.controller";
import { zCreateBooking, zUpdateBookingStatus } from "./booking.validation";

const router = express.Router();

// Public routes
// Create booking and initiate payment (optional auth - sets userId if user is logged in)
router.post(
  "/create",
  optionalAuthMiddleware, // Optional auth - sets req.user if token exists
  validateRequest(zCreateBooking),
  BookingController.createBooking
);

// Payment callback routes (called by SSLCommerz)
// These routes should be publicly accessible as SSLCommerz will call them
router.post("/payment/success", BookingController.paymentSuccess);
router.post("/payment/fail", BookingController.paymentFail);
router.post("/payment/cancel", BookingController.paymentCancel);
router.post("/payment/ipn", BookingController.paymentIPN);

// These are also GET routes for browser redirects
router.get("/payment/success", BookingController.paymentSuccess);
router.get("/payment/fail", BookingController.paymentFail);
router.get("/payment/cancel", BookingController.paymentCancel);

// Public route to verify payment (can be used by frontend)
router.get("/verify/:transactionId", BookingController.verifyPayment);

// Public route to get booking by transaction ID
router.get(
  "/transaction/:transactionId",
  BookingController.getBookingByTransactionId
);

// Protected routes (require authentication)
router.use(authMiddleware);

// User routes (require authentication but not admin)
router.get("/my-bookings", BookingController.getMyBookings);

// Admin only routes
router.use(adminMiddleware);

// Get all bookings with filters and pagination
router.get("/", BookingController.getAllBookings);

// Get booking statistics
router.get("/stats", BookingController.getBookingStats);

// Get booking by ID
router.get("/:id", BookingController.getBookingById);

// Update booking status
router.patch(
  "/:id/status",
  validateRequest(zUpdateBookingStatus),
  BookingController.updateBookingStatus
);

// Delete booking
router.delete("/:id", BookingController.deleteBooking);

export default router;
