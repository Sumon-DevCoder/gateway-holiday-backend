import express from "express";
import adminMiddleware from "../../middlewares/adminMiddleware";
import authMiddleware from "../../middlewares/authMiddleware";
import validateRequest from "../../middlewares/zodValidation";
import { VisaTypeController } from "./visaType.controller";
import { VisaTypeValidation } from "./visaType.validation";

const router = express.Router();

// Public routes
router.get("/active", VisaTypeController.getActiveVisaTypes);

// Protected routes (require authentication)
router.use(authMiddleware);

// Admin routes (require admin role)
router.use(adminMiddleware);

router
  .route("/")
  .post(
    validateRequest(VisaTypeValidation.createVisaTypeValidationSchema),
    VisaTypeController.createVisaType
  )
  .get(VisaTypeController.getAllVisaTypes);

router
  .route("/:id")
  .get(VisaTypeController.getSingleVisaType)
  .patch(
    validateRequest(VisaTypeValidation.updateVisaTypeValidationSchema),
    VisaTypeController.updateVisaType
  )
  .delete(VisaTypeController.deleteVisaType);

router.patch(
  "/:id/toggle-status",
  validateRequest(VisaTypeValidation.toggleStatusValidationSchema),
  VisaTypeController.toggleVisaTypeStatus
);

export const VisaTypeRoutes = router;
