import express from "express";
import adminMiddleware from "../../middlewares/adminMiddleware";
import authMiddleware from "../../middlewares/authMiddleware";
import validateRequest from "../../middlewares/zodValidation";
import VisaBookingController from "./visaBooking.controller";
import {
  zCreateVisaBooking,
  zUpdateVisaBooking,
} from "./visaBooking.validation";

const router = express.Router();

// Public routes
router.post(
  "/",
  validateRequest(zCreateVisaBooking),
  VisaBookingController.createVisaBooking
);

// Visa application route (Public)
router.post(
  "/apply",
  validateRequest(zCreateVisaBooking),
  VisaBookingController.createVisaBooking
);

// Payment callback routes (called by SSLCOMMERZ) - Public
router.post("/payment/success", VisaBookingController.handlePaymentSuccess);
router.post("/payment/fail", VisaBookingController.handlePaymentFail);
router.post("/payment/cancel", VisaBookingController.handlePaymentCancel);
router.post("/payment/ipn", VisaBookingController.handlePaymentIPN);

// These are also GET routes for browser redirects
router.get("/payment/success", VisaBookingController.handlePaymentSuccess);
router.get("/payment/fail", VisaBookingController.handlePaymentFail);
router.get("/payment/cancel", VisaBookingController.handlePaymentCancel);

// Public route to get visa booking by transaction ID
router.get(
  "/transaction/:transactionId",
  VisaBookingController.getVisaBookingByTransactionId
);

// User routes (require authentication but not admin)
router.use(authMiddleware);

// Get user's own visa bookings
router.get("/my-bookings", VisaBookingController.getMyVisaBookings);
router.get("/my-bookings/:id", VisaBookingController.getMyVisaBookingById);

// Admin only routes
router.use(adminMiddleware);

router.get("/", VisaBookingController.getVisaBookings);
router.get("/stats", VisaBookingController.getVisaBookingStats);
router.get("/:id", VisaBookingController.getVisaBookingById);
router.patch(
  "/:id",
  validateRequest(zUpdateVisaBooking),
  VisaBookingController.updateVisaBookingStatus
);
router.delete("/:id", VisaBookingController.deleteVisaBooking);

export default router;
