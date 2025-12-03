import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import logger from "../../config/logger";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { NewsletterService } from "./newsletter.service";

// Subscribe to newsletter
const subscribeNewsletter = catchAsync(async (req: Request, res: Response) => {
  const { email } = req.body;
  const ipAddress = req.ip || req.socket.remoteAddress;

  logger.info("Newsletter subscription request received", {
    email,
    ipAddress,
  });

  const result = await NewsletterService.subscribeToNewsletter(
    email,
    ipAddress
  );

  sendResponse(res, StatusCodes.CREATED, {
    success: true,
    message:
      "Thank you for subscribing! You'll receive the latest travel deals and updates.",
    data: {
      id: result._id,
      email: result.email,
      createdAt: result.createdAt,
    },
  });
});

// Get all newsletter subscribers with pagination and search
const getAllSubscribers = catchAsync(async (req: Request, res: Response) => {
  const {
    page = "1",
    limit = "10",
    sortBy = "createdAt",
    sortOrder = "desc",
    search,
  } = req.query;

  // Convert string parameters to appropriate types
  const pageNumber = parseInt(page as string, 10);
  const limitNumber = parseInt(limit as string, 10);
  const sortOrderValue =
    (sortOrder as string).toLowerCase() === "asc" ? "asc" : "desc";

  logger.info("Fetching newsletter subscribers with filters", {
    page: pageNumber,
    limit: limitNumber,
    sortBy,
    sortOrder: sortOrderValue,
    search: search || "none",
  });

  const result = await NewsletterService.getAllSubscribers(
    pageNumber,
    limitNumber,
    sortBy as string,
    sortOrderValue,
    search as string
  );

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Newsletter subscribers retrieved successfully",
    data: result.subscribers,
    pagination: {
      page: result.currentPage,
      limit: limitNumber,
      total: result.totalSubscribers,
      pages: result.totalPages,
    },
  });
});

// Get subscriber by ID
const getSubscriberById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  logger.info("Fetching subscriber by ID", { subscriberId: id });

  const result = await NewsletterService.getSubscriberById(id as string);

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Subscriber retrieved successfully",
    data: result,
  });
});

// Delete subscriber by ID
const deleteSubscriberById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  logger.info("Deleting subscriber by ID", { subscriberId: id });

  await NewsletterService.deleteSubscriberById(id as string);

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Subscriber deleted successfully",
    data: null,
  });
});

// Get newsletter statistics
const getNewsletterStats = catchAsync(async (req: Request, res: Response) => {
  logger.info("Fetching newsletter statistics");

  const result = await NewsletterService.getNewsletterStats();

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Newsletter statistics retrieved successfully",
    data: result,
  });
});

export const NewsletterController = {
  subscribeNewsletter,
  getAllSubscribers,
  getSubscriberById,
  deleteSubscriberById,
  getNewsletterStats,
};
