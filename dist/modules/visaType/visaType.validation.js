"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisaTypeValidation = void 0;
const zod_1 = require("zod");
const createVisaTypeValidationSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Visa type name is required"),
        isActive: zod_1.z.boolean().optional().default(true),
    }),
});
const updateVisaTypeValidationSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Visa type name is required").optional(),
        isActive: zod_1.z.boolean().optional(),
    }),
});
const toggleStatusValidationSchema = zod_1.z.object({
    body: zod_1.z.object({
        isActive: zod_1.z.boolean({
            message: "isActive is required",
        }),
    }),
});
exports.VisaTypeValidation = {
    createVisaTypeValidationSchema,
    updateVisaTypeValidationSchema,
    toggleStatusValidationSchema,
};
//# sourceMappingURL=visaType.validation.js.map