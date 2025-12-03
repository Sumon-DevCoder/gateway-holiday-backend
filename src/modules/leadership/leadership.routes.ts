import { Router } from "express";
import { USER_ROLES } from "../../enums/user";
import auth from "../../middlewares/auth";
import { uploadLeadershipSingle } from "../../middlewares/upload";
import validateParams from "../../middlewares/validateParams";
import validateRequest from "../../middlewares/zodValidation";
import { LeadershipController } from "./leadership.controller";
import {
  createLeadershipValidation,
  idParamValidation,
  updateLeadershipValidation,
} from "./leadership.validation";

const router = Router();

// Public - get active leadership highlight
router.get("/", LeadershipController.getActiveLeadership);

// Admin - get all leadership highlights
router.get(
  "/all",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  LeadershipController.getAllLeadership
);

// Admin - get single leadership highlight by ID
router.get(
  "/:id",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  validateParams(idParamValidation),
  LeadershipController.getLeadershipById
);

// Admin - create leadership highlight
router.post(
  "/",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  uploadLeadershipSingle,
  validateRequest(createLeadershipValidation),
  LeadershipController.createLeadership
);

// Admin - update leadership highlight (supports optional image upload)
router.patch(
  "/:id",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  validateParams(idParamValidation),
  uploadLeadershipSingle,
  validateRequest(updateLeadershipValidation),
  LeadershipController.updateLeadership
);

// Admin - delete leadership highlight
router.delete(
  "/:id",
  auth([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]),
  validateParams(idParamValidation),
  LeadershipController.deleteLeadership
);

export const LeadershipRoutes = router;


