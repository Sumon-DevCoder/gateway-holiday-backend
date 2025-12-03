import httpStatus from "http-status-codes";
import logger from "../../config/logger";
import { INewsletter, Newsletter } from "../../models/newsletter.model";
import ApiError from "../../utils/ApiError";

// Subscribe to newsletter
const subscribeToNewsletter = async (
  email: string,
  ipAddress?: string
): Promise<INewsletter> => {
  try {
    // Check if email already exists
    const existingSubscriber = await Newsletter.findOne({ email });

    if (existingSubscriber) {
      throw new ApiError(
        httpStatus.CONFLICT,
        "This email is already subscribed to our newsletter"
      );
    }

    // Create new subscription
    const newSubscriber = await Newsletter.create({ email });

    logger.info("New newsletter subscription created", { email });
    return newSubscriber;
  } catch (error: any) {
    logger.error("Error in subscribeToNewsletter:", error);

    if (error.name === "ValidationError") {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Validation failed: " + error.message
      );
    }

    if (error instanceof ApiError) {
      throw error;
    }

    if (error.code === 11000) {
      throw new ApiError(
        httpStatus.CONFLICT,
        "This email is already subscribed"
      );
    }

    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to subscribe to newsletter"
    );
  }
};

// Get all newsletter subscribers with pagination and search
const getAllSubscribers = async (
  page: number = 1,
  limit: number = 10,
  sortBy: string = "createdAt",
  sortOrder: "asc" | "desc" = "desc",
  search?: string
): Promise<{
  subscribers: INewsletter[];
  totalSubscribers: number;
  totalPages: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}> => {
  try {
    // Validate pagination parameters
    const pageNumber = Math.max(1, page);
    const limitNumber = Math.max(1, Math.min(100, limit)); // Max 100 items per page
    const skip = (pageNumber - 1) * limitNumber;

    // Build search query
    let searchQuery: any = {};

    // Add search filter
    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), "i");
      searchQuery = { email: { $regex: searchRegex } };
    }

    // Build sort object
    const sortObject: any = {};
    sortObject[sortBy] = sortOrder === "asc" ? 1 : -1;

    // Execute queries in parallel
    const [subscribers, totalSubscribers] = await Promise.all([
      Newsletter.find(searchQuery)
        .sort(sortObject)
        .skip(skip)
        .limit(limitNumber)
        .lean(),
      Newsletter.countDocuments(searchQuery),
    ]);

    // Calculate pagination info
    const totalPages = Math.ceil(totalSubscribers / limitNumber);
    const hasNextPage = pageNumber < totalPages;
    const hasPrevPage = pageNumber > 1;

    logger.info("Newsletter subscribers retrieved successfully", {
      count: subscribers.length,
      totalSubscribers,
      page: pageNumber,
    });

    return {
      subscribers,
      totalSubscribers,
      totalPages,
      currentPage: pageNumber,
      hasNextPage,
      hasPrevPage,
    };
  } catch (error: any) {
    logger.error("Error in getAllSubscribers:", error);
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to retrieve newsletter subscribers"
    );
  }
};

// Get subscriber by ID
const getSubscriberById = async (
  subscriberId: string
): Promise<INewsletter> => {
  try {
    const subscriber = await Newsletter.findById(subscriberId).lean();

    if (!subscriber) {
      throw new ApiError(httpStatus.NOT_FOUND, "Subscriber not found");
    }

    logger.info("Subscriber retrieved successfully", { subscriberId });
    return subscriber;
  } catch (error: any) {
    logger.error("Error in getSubscriberById:", error);

    if (error.name === "CastError") {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid subscriber ID format"
      );
    }

    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to retrieve subscriber"
    );
  }
};

// Delete subscriber by ID
const deleteSubscriberById = async (subscriberId: string): Promise<void> => {
  try {
    const deletedSubscriber = await Newsletter.findByIdAndDelete(subscriberId);

    if (!deletedSubscriber) {
      throw new ApiError(httpStatus.NOT_FOUND, "Subscriber not found");
    }

    logger.info("Subscriber deleted successfully", { subscriberId });
  } catch (error: any) {
    logger.error("Error in deleteSubscriberById:", error);

    if (error.name === "CastError") {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid subscriber ID format"
      );
    }

    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to delete subscriber"
    );
  }
};

// Get newsletter statistics
const getNewsletterStats = async (): Promise<{
  totalSubscribers: number;
  todaySubscribers: number;
  weekSubscribers: number;
  monthSubscribers: number;
}> => {
  try {
    const now = new Date();
    const startOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const startOfWeek = new Date(startOfDay);
    startOfWeek.setDate(startOfDay.getDate() - startOfDay.getDay());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      totalSubscribers,
      todaySubscribers,
      weekSubscribers,
      monthSubscribers,
    ] = await Promise.all([
      Newsletter.countDocuments(),
      Newsletter.countDocuments({ createdAt: { $gte: startOfDay } }),
      Newsletter.countDocuments({ createdAt: { $gte: startOfWeek } }),
      Newsletter.countDocuments({ createdAt: { $gte: startOfMonth } }),
    ]);

    return {
      totalSubscribers,
      todaySubscribers,
      weekSubscribers,
      monthSubscribers,
    };
  } catch (error: any) {
    logger.error("Error in getNewsletterStats:", error);
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to retrieve newsletter statistics"
    );
  }
};

export const NewsletterService = {
  subscribeToNewsletter,
  getAllSubscribers,
  getSubscriberById,
  deleteSubscriberById,
  getNewsletterStats,
};
