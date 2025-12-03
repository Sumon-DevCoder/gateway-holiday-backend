"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const adminMiddleware_1 = __importDefault(require("../../middlewares/adminMiddleware"));
const authMiddleware_1 = __importDefault(require("../../middlewares/authMiddleware"));
const zodValidation_1 = __importDefault(require("../../middlewares/zodValidation"));
const visaBookingQuery_controller_1 = __importDefault(require("./visaBookingQuery.controller"));
const visaBookingQuery_validation_1 = require("./visaBookingQuery.validation");
const router = express_1.default.Router();
// Public routes
router.post("/", (0, zodValidation_1.default)(visaBookingQuery_validation_1.zCreateVisaBookingQuery), visaBookingQuery_controller_1.default.createVisaBookingQuery);
// Protected routes (Admin only)
router.use(authMiddleware_1.default);
router.use(adminMiddleware_1.default);
router.get("/", visaBookingQuery_controller_1.default.getVisaBookingQueries);
router.get("/stats", visaBookingQuery_controller_1.default.getVisaBookingQueryStats);
router.get("/:id", visaBookingQuery_controller_1.default.getVisaBookingQueryById);
router.patch("/:id", (0, zodValidation_1.default)(visaBookingQuery_validation_1.zUpdateVisaBookingQuery), visaBookingQuery_controller_1.default.updateVisaBookingQueryStatus);
router.delete("/:id", visaBookingQuery_controller_1.default.deleteVisaBookingQuery);
exports.default = router;
//# sourceMappingURL=visaBookingQuery.routes.js.map