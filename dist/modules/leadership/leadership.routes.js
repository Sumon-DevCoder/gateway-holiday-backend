"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadershipRoutes = void 0;
const express_1 = require("express");
const user_1 = require("../../enums/user");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const upload_1 = require("../../middlewares/upload");
const validateParams_1 = __importDefault(require("../../middlewares/validateParams"));
const zodValidation_1 = __importDefault(require("../../middlewares/zodValidation"));
const leadership_controller_1 = require("./leadership.controller");
const leadership_validation_1 = require("./leadership.validation");
const router = (0, express_1.Router)();
// Public - get active leadership highlight
router.get("/", leadership_controller_1.LeadershipController.getActiveLeadership);
// Admin - get all leadership highlights
router.get("/all", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), leadership_controller_1.LeadershipController.getAllLeadership);
// Admin - get single leadership highlight by ID
router.get("/:id", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), (0, validateParams_1.default)(leadership_validation_1.idParamValidation), leadership_controller_1.LeadershipController.getLeadershipById);
// Admin - create leadership highlight
router.post("/", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), upload_1.uploadLeadershipSingle, (0, zodValidation_1.default)(leadership_validation_1.createLeadershipValidation), leadership_controller_1.LeadershipController.createLeadership);
// Admin - update leadership highlight (supports optional image upload)
router.patch("/:id", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), (0, validateParams_1.default)(leadership_validation_1.idParamValidation), upload_1.uploadLeadershipSingle, (0, zodValidation_1.default)(leadership_validation_1.updateLeadershipValidation), leadership_controller_1.LeadershipController.updateLeadership);
// Admin - delete leadership highlight
router.delete("/:id", (0, auth_1.default)([user_1.USER_ROLES.ADMIN, user_1.USER_ROLES.SUPER_ADMIN]), (0, validateParams_1.default)(leadership_validation_1.idParamValidation), leadership_controller_1.LeadershipController.deleteLeadership);
exports.LeadershipRoutes = router;
//# sourceMappingURL=leadership.routes.js.map