import { Router } from "express";
import { z } from "zod";
import adminMiddleware from "../../middlewares/adminMiddleware";
import authMiddleware from "../../middlewares/authMiddleware";
import validateRequest from "../../middlewares/zodValidation";
import adminController from "./admin.controller";

const router = Router();

// Validation schemas
const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["admin", "user", "super_admin"]).optional(),
  }),
});

const updateUserSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").optional(),
    email: z.string().email("Invalid email format").optional(),
    role: z.enum(["admin", "user", "super_admin"]).optional(),
  }),
});

const changeRoleSchema = z.object({
  body: z.object({
    role: z.enum(["admin", "user", "super_admin"]),
  }),
});

// All admin routes require authentication and admin privileges
router.use(authMiddleware);
router.use(adminMiddleware);

// Dashboard stats
router.get("/dashboard/stats", adminController.getDashboardStats);

// Get allowed roles for current admin
router.get("/allowed-roles", adminController.getAllowedRoles);

// User management routes
router.get("/users", adminController.getAllUsers);
router.get("/users/:id", adminController.getUserById);
router.post(
  "/users",
  validateRequest(createUserSchema),
  adminController.createUser
);
router.patch(
  "/users/:id",
  validateRequest(updateUserSchema),
  adminController.updateUser
);
router.delete("/users/:id", adminController.deleteUser);
router.patch(
  "/users/:id/role",
  validateRequest(changeRoleSchema),
  adminController.changeUserRole
);

export default router;
