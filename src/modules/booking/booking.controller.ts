import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import config from "../../config/env";
import logger from "../../config/logger";
import User from "../../modules/auth/auth.model";
import ApiError from "../../utils/ApiError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { BookingService } from "./booking.service";

// Create booking and initiate payment
const createBooking = catchAsync(async (req: Request, res: Response) => {
  const bookingData = req.body;

  // Add userId if user is authenticated
  if (req.user?.id) {
    bookingData.userId = req.user.id;
    logger.info("Booking created by authenticated user", {
      userId: req.user.id,
      userRole: req.user.role,
      email: bookingData.email,
    });
  } else {
    logger.info("Booking created by unauthenticated user", {
      email: bookingData.email,
      phone: bookingData.phone,
    });
  }

  // Extract security information
  const ipAddress =
    (req.headers["x-forwarded-for"] as string) ||
    (req.headers["x-real-ip"] as string) ||
    req.ip ||
    req.socket.remoteAddress ||
    "unknown";

  const userAgent = req.headers["user-agent"] || "unknown";

  const result = await BookingService.createBookingAndInitiatePayment(
    bookingData,
    ipAddress,
    userAgent
  );

  logger.info("Booking created via API", {
    bookingId: result.booking._id,
    transactionId: result.booking.transactionId,
    ip: ipAddress,
  });

  sendResponse(res, httpStatus.CREATED, {
    success: true,
    message: "Booking created successfully. Redirecting to payment gateway.",
    data: {
      bookingId: result.booking._id,
      transactionId: result.booking.transactionId,
      paymentUrl: result.paymentUrl,
      sessionKey: result.sessionKey,
      booking: {
        name: result.booking.name,
        email: result.booking.email,
        tourTitle: result.booking.tourTitle,
        bookingFee: result.booking.bookingFee,
        bookingStatus: result.booking.bookingStatus,
        paymentStatus: result.booking.paymentStatus,
      },
    },
  });
});

// Payment success callback
const paymentSuccess = catchAsync(async (req: Request, res: Response) => {
  // SSLCommerz can send data in both body and query, merge them
  const paymentData = { ...req.query, ...req.body };

  if (!paymentData.tran_id) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "Transaction ID is missing from payment callback"
    );
  }

  logger.info("Payment success callback received", { paymentData });

  const booking = await BookingService.handlePaymentSuccess(paymentData);

  // Redirect to frontend success page with booking details
  const frontendUrl =
    config.urls.frontendUrl || config.cors.origin || "http://localhost:3000";
  const redirectUrl = `${frontendUrl}/booking-success?tran_id=${booking.transactionId}`;

  logger.info("Redirecting to frontend", { redirectUrl });

  // Redirect instead of JSON response for better UX
  res.redirect(redirectUrl);
});

// Payment failure callback
const paymentFail = catchAsync(async (req: Request, res: Response) => {
  const paymentData = { ...req.query, ...req.body };
  const tran_id = paymentData.tran_id;

  logger.warn("Payment failure callback received", {
    transactionId: tran_id,
    errorData: paymentData,
  });

  await BookingService.handlePaymentFailure(tran_id as string, paymentData);

  // Redirect to frontend failure page
  const frontendUrl =
    config.urls.frontendUrl || config.cors.origin || "http://localhost:3000";
  const redirectUrl = `${frontendUrl}/booking-failed?tran_id=${tran_id}`;

  res.redirect(redirectUrl);
});

// Payment cancellation callback
const paymentCancel = catchAsync(async (req: Request, res: Response) => {
  const paymentData = { ...req.query, ...req.body };
  const tran_id = paymentData.tran_id;

  logger.info("Payment cancellation callback received", {
    transactionId: tran_id,
  });

  await BookingService.handlePaymentFailure(tran_id as string, {
    error: "Payment cancelled by user",
  });

  // Redirect to frontend cancellation page
  const frontendUrl =
    config.urls.frontendUrl || config.cors.origin || "http://localhost:3000";
  const redirectUrl = `${frontendUrl}/booking-cancelled?tran_id=${tran_id}`;

  res.redirect(redirectUrl);
});

// IPN (Instant Payment Notification) callback
const paymentIPN = catchAsync(async (req: Request, res: Response) => {
  const ipnData = req.body;

  logger.info("IPN callback received", { ipnData });

  // Verify the payment
  const transactionId = ipnData.tran_id;
  const verification = await BookingService.verifyPayment(transactionId);

  sendResponse(res, httpStatus.OK, {
    success: true,
    message: "IPN processed successfully.",
    data: {
      transactionId,
      isValid: verification.isValid,
    },
  });
});

// Get all bookings (Admin only)
const getAllBookings = catchAsync(async (req: Request, res: Response) => {
  const {
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = "desc",
    search,
    paymentStatus,
    bookingStatus,
  } = req.query;

  const result = await BookingService.getAllBookings(
    Number(page),
    Number(limit),
    sortBy as string,
    sortOrder as "asc" | "desc",
    search as string,
    paymentStatus as string,
    bookingStatus as string
  );

  sendResponse(res, httpStatus.OK, {
    success: true,
    message: "Bookings retrieved successfully.",
    data: result.bookings,
    pagination: {
      page: result.currentPage,
      limit: Number(limit),
      total: result.totalBookings,
      pages: result.totalPages,
    },
  });
});

// Get booking by ID
const getBookingById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const booking = await BookingService.getBookingById(id!);

  sendResponse(res, httpStatus.OK, {
    success: true,
    message: "Booking retrieved successfully.",
    data: booking,
  });
});

// Get booking by transaction ID
const getBookingByTransactionId = catchAsync(
  async (req: Request, res: Response) => {
    const { transactionId } = req.params;

    const booking = await BookingService.getBookingByTransactionId(
      transactionId!
    );

    sendResponse(res, httpStatus.OK, {
      success: true,
      message: "Booking retrieved successfully.",
      data: booking,
    });
  }
);

// Verify payment status
const verifyPayment = catchAsync(async (req: Request, res: Response) => {
  const { transactionId } = req.params;

  const verification = await BookingService.verifyPayment(transactionId!);

  sendResponse(res, httpStatus.OK, {
    success: true,
    message: verification.isValid
      ? "Payment verified successfully."
      : "Payment verification failed.",
    data: {
      transactionId,
      isValid: verification.isValid,
      booking: verification.booking,
    },
  });
});

// Update booking status (Admin only)
const updateBookingStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { bookingStatus } = req.body;

  const booking = await BookingService.updateBookingStatus(id!, bookingStatus);

  sendResponse(res, httpStatus.OK, {
    success: true,
    message: "Booking status updated successfully.",
    data: booking,
  });
});

// Get booking statistics (Admin only)
const getBookingStats = catchAsync(async (req: Request, res: Response) => {
  const stats = await BookingService.getBookingStats();

  sendResponse(res, httpStatus.OK, {
    success: true,
    message: "Booking statistics retrieved successfully.",
    data: stats,
  });
});

// Get user's own bookings
const getMyBookings = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.id;

  logger.info("getMyBookings called", {
    userId,
    userRole: req.user?.role,
    hasUser: !!req.user,
  });

  if (!userId) {
    logger.error("getMyBookings: User ID not found in request", {
      user: req.user,
    });
    throw new ApiError(httpStatus.UNAUTHORIZED, "User ID not found in request");
  }

  // Get user email for fallback search (for bookings created before login)
  const user = await User.findById(userId).select("email").lean();
  const userEmail = user?.email?.toLowerCase().trim();

  const bookings = await BookingService.getMyBookings(
    userId,
    userEmail || undefined
  );

  logger.info(`Returning ${bookings.length} bookings for user ${userId}`);

  sendResponse(res, httpStatus.OK, {
    success: true,
    message: "User bookings retrieved successfully.",
    data: bookings,
  });
});

// Delete booking (Admin only)
const deleteBooking = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  await BookingService.deleteBooking(id!);

  sendResponse(res, httpStatus.OK, {
    success: true,
    message: "Booking deleted successfully.",
  });
});

export const BookingController = {
  createBooking,
  paymentSuccess,
  paymentFail,
  paymentCancel,
  paymentIPN,
  getAllBookings,
  getBookingById,
  getBookingByTransactionId,
  verifyPayment,
  updateBookingStatus,
  deleteBooking,
  getBookingStats,
  getMyBookings,
};
