"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisaTypeRoutes = void 0;
const express_1 = __importDefault(require("express"));
const adminMiddleware_1 = __importDefault(require("../../middlewares/adminMiddleware"));
const authMiddleware_1 = __importDefault(require("../../middlewares/authMiddleware"));
const zodValidation_1 = __importDefault(require("../../middlewares/zodValidation"));
const visaType_controller_1 = require("./visaType.controller");
const visaType_validation_1 = require("./visaType.validation");
const router = express_1.default.Router();
// Public routes
router.get("/active", visaType_controller_1.VisaTypeController.getActiveVisaTypes);
// Protected routes (require authentication)
router.use(authMiddleware_1.default);
// Admin routes (require admin role)
router.use(adminMiddleware_1.default);
router
    .route("/")
    .post((0, zodValidation_1.default)(visaType_validation_1.VisaTypeValidation.createVisaTypeValidationSchema), visaType_controller_1.VisaTypeController.createVisaType)
    .get(visaType_controller_1.VisaTypeController.getAllVisaTypes);
router
    .route("/:id")
    .get(visaType_controller_1.VisaTypeController.getSingleVisaType)
    .patch((0, zodValidation_1.default)(visaType_validation_1.VisaTypeValidation.updateVisaTypeValidationSchema), visaType_controller_1.VisaTypeController.updateVisaType)
    .delete(visaType_controller_1.VisaTypeController.deleteVisaType);
router.patch("/:id/toggle-status", (0, zodValidation_1.default)(visaType_validation_1.VisaTypeValidation.toggleStatusValidationSchema), visaType_controller_1.VisaTypeController.toggleVisaTypeStatus);
exports.VisaTypeRoutes = router;
//# sourceMappingURL=visaType.routes.js.map