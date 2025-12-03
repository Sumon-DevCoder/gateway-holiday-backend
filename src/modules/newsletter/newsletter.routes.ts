import { Router } from "express";
import { USER_ROLES } from "../../enums/user";
import auth from "../../middlewares/auth";
import validateRequest from "../../middlewares/zodValidation";
import { NewsletterController } from "./newsletter.controller";
import { NewsletterValidation } from "./newsletter.validation";

const router = Router();

/**
 * @route POST /api/newsletter/subscribe
 * @desc Subscribe to newsletter
 * @access Public
 */
router.post(
  "/subscribe",
  validateRequest(NewsletterValidation.subscribeNewsletterValidation),
  NewsletterController.subscribeNewsletter
);

/**
 * @route GET /api/newsletter/all
 * @desc Get all newsletter subscribers with pagination and search
 * @access Private (Admin only)
 * @query page, limit, sortBy, sortOrder, search
 */
router.get(
  "/all",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  NewsletterController.getAllSubscribers
);

/**
 * @route GET /api/newsletter/stats
 * @desc Get newsletter statistics for admin dashboard
 * @access Private (Admin only)
 */
router.get(
  "/stats",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  NewsletterController.getNewsletterStats
);

/**
 * @route GET /api/newsletter/:id
 * @desc Get subscriber by ID
 * @access Private (Admin only)
 */
router.get(
  "/:id",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  validateRequest(NewsletterValidation.getSubscriberByIdValidation),
  NewsletterController.getSubscriberById
);

/**
 * @route DELETE /api/newsletter/:id
 * @desc Delete subscriber by ID
 * @access Private (Admin only)
 */
router.delete(
  "/:id",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  validateRequest(NewsletterValidation.getSubscriberByIdValidation),
  NewsletterController.deleteSubscriberById
);

export const NewsletterRoutes = router;
