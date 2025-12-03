import { Request, Response } from "express";
import config from "../../config/env";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import VisaBookingService from "./visaBooking.service";

class VisaBookingController {
  // Create visa booking (Public)
  createVisaBooking = catchAsync(async (req: Request, res: Response) => {
    const ipAddress = req.ip || req.connection.remoteAddress || "";
    const userAgent = req.get("User-Agent") || "";
    const userId = req.body.userId; // Get userId from request body

    const result = await VisaBookingService.createVisaBookingAndInitiatePayment(
      req.body,
      ipAddress,
      userAgent,
      userId
    );

    sendResponse(res, 200, {
      success: true,
      message:
        "Visa booking created successfully. Redirecting to payment gateway...",
      data: result,
    });
  });

  // Get all visa bookings (Admin only)
  getVisaBookings = catchAsync(async (req: Request, res: Response) => {
    const result = await VisaBookingService.getVisaBookings(req.query);

    sendResponse(res, 200, {
      success: true,
      message: "Visa bookings retrieved successfully",
      data: result.data,
      pagination: result.pagination,
    });
  });

  // Get visa booking by ID (Admin only)
  getVisaBookingById = catchAsync(async (req: Request, res: Response) => {
    const booking = await VisaBookingService.getVisaBookingById(
      req.params.id as string
    );

    sendResponse(res, 200, {
      success: true,
      message: "Visa booking retrieved successfully",
      data: booking,
    });
  });

  // Update visa booking status (Admin only)
  updateVisaBookingStatus = catchAsync(async (req: Request, res: Response) => {
    const booking = await VisaBookingService.updateVisaBookingStatus(
      req.params.id as string,
      req.body
    );

    sendResponse(res, 200, {
      success: true,
      message: "Visa booking status updated successfully",
      data: booking,
    });
  });

  // Delete visa booking (Admin only)
  deleteVisaBooking = catchAsync(async (req: Request, res: Response) => {
    await VisaBookingService.deleteVisaBooking(req.params.id as string);

    sendResponse(res, 200, {
      success: true,
      message: "Visa booking deleted successfully",
    });
  });

  // Get statistics (Admin only)
  getVisaBookingStats = catchAsync(async (req: Request, res: Response) => {
    const stats = await VisaBookingService.getVisaBookingStats();

    sendResponse(res, 200, {
      success: true,
      message: "Statistics retrieved successfully",
      data: stats,
    });
  });

  // Get visa booking by transaction ID (Public)
  getVisaBookingByTransactionId = catchAsync(
    async (req: Request, res: Response) => {
      const { transactionId } = req.params;

      if (!transactionId) {
        return sendResponse(res, 400, {
          success: false,
          message: "Transaction ID is required",
        });
      }

      const booking = await VisaBookingService.findVisaBookingByTransactionId(
        transactionId
      );

      if (!booking) {
        return sendResponse(res, 404, {
          success: false,
          message: `Visa booking not found for transaction ID: ${transactionId}`,
        });
      }

      sendResponse(res, 200, {
        success: true,
        message: "Visa booking retrieved successfully",
        data: booking,
      });
    }
  );

  // Get user's own visa bookings
  getMyVisaBookings = catchAsync(async (req: Request, res: Response) => {
    const userId = (req as any).user?.id;

    if (!userId) {
      return sendResponse(res, 401, {
        success: false,
        message: "User not authenticated",
      });
    }

    const result = await VisaBookingService.getUserVisaBookings(
      userId,
      req.query
    );

    sendResponse(res, 200, {
      success: true,
      message: "Your visa bookings retrieved successfully",
      data: result.data,
      pagination: result.pagination,
    });
  });

  // Get user's specific visa booking
  getMyVisaBookingById = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).user?.id;

    if (!userId) {
      return sendResponse(res, 401, {
        success: false,
        message: "User not authenticated",
      });
    }

    if (!id) {
      return sendResponse(res, 400, {
        success: false,
        message: "Booking ID is required",
      });
    }

    const booking = await VisaBookingService.getUserVisaBookingById(
      id,
      userId as string
    );

    sendResponse(res, 200, {
      success: true,
      message: "Visa booking retrieved successfully",
      data: booking,
    });
  });

  // Payment callback handlers (consistent with booking service)
  handlePaymentSuccess = catchAsync(async (req: Request, res: Response) => {
    // SSLCommerz can send data in both body and query, merge them
    const callbackData = { ...req.body, ...req.query };

    const transactionId = callbackData.tran_id;
    if (!transactionId) {
      console.error("❌ No transaction ID in callback data");
      const frontendUrl = config.cors.origin || "http://localhost:3000";
      return res.redirect(
        `${frontendUrl}/visa/payment/fail?error=no_transaction_id`
      );
    }

    try {
      // Verify payment with SSLCommerz (consistent with booking service)
      const result = await VisaBookingService.verifyVisaBookingPayment(
        transactionId
      );

      if (result.isValid) {
        const frontendUrl = config.cors.origin || "http://localhost:3000";
        return res.redirect(
          `${frontendUrl}/visa/payment/success?tran_id=${transactionId}`
        );
      } else {
        const frontendUrl = config.cors.origin || "http://localhost:3000";
        return res.redirect(
          `${frontendUrl}/visa/payment/fail?error=verification_failed`
        );
      }
    } catch (error: any) {
      console.error("Error processing payment success:", error);
      const frontendUrl = config.cors.origin || "http://localhost:3000";
      return res.redirect(
        `${frontendUrl}/visa/payment/fail?error=processing_error`
      );
    }
  });

  handlePaymentFail = catchAsync(async (req: Request, res: Response) => {
    const callbackData = { ...req.body, ...req.query };

    const transactionId = callbackData.tran_id;
    if (transactionId) {
      // Update booking status to closed (payment failed)
      try {
        const booking = await VisaBookingService.findVisaBookingByTransactionId(
          transactionId
        );
        if (booking) {
          await VisaBookingService.updateVisaBookingStatus(
            booking._id!.toString(),
            { status: "closed" }
          );
        }
      } catch (error) {
        console.error("Error updating failed payment status:", error);
      }
    }

    const frontendUrl = config.cors.origin || "http://localhost:3000";
    return res.redirect(
      `${frontendUrl}/visa/payment/fail?error=payment_failed`
    );
  });

  handlePaymentCancel = catchAsync(async (req: Request, res: Response) => {
    const callbackData = { ...req.body, ...req.query };

    const frontendUrl = config.cors.origin || "http://localhost:3000";
    return res.redirect(
      `${frontendUrl}/visa/payment/cancel?error=payment_cancelled`
    );
  });

  handlePaymentIPN = catchAsync(async (req: Request, res: Response) => {
    const callbackData = { ...req.body, ...req.query };

    const transactionId = callbackData.tran_id;
    if (!transactionId) {
      console.error("❌ No transaction ID in IPN callback data");
      return res.status(400).json({ error: "No transaction ID" });
    }

    try {
      // Verify payment with SSLCommerz
      const result = await VisaBookingService.verifyVisaBookingPayment(
        transactionId
      );

      if (result.isValid) {
        return res.status(200).json({ status: "success" });
      } else {
        return res.status(400).json({ status: "failed" });
      }
    } catch (error: any) {
      console.error("Error processing IPN callback:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });
}

export default new VisaBookingController();
