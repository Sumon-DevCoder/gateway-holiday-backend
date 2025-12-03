"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.idParamValidation = exports.updateLeadershipValidation = exports.createLeadershipValidation = void 0;
const zod_1 = require("zod");
const booleanStringSchema = zod_1.z
    .union([
    zod_1.z.boolean(),
    zod_1.z
        .string()
        .min(1)
        .refine((value) => ["true", "false"].includes(value.trim().toLowerCase()), { message: "isActive must be true or false" }),
])
    .optional();
exports.createLeadershipValidation = zod_1.z.object({
    params: zod_1.z.object({}).optional(),
    query: zod_1.z.object({}).optional(),
    body: zod_1.z.object({
        name: zod_1.z
            .string()
            .min(1, { message: "Name is required" })
            .max(120, { message: "Name cannot exceed 120 characters" }),
        designation: zod_1.z
            .string()
            .min(1, { message: "Designation is required" })
            .max(150, { message: "Designation cannot exceed 150 characters" }),
        quote: zod_1.z
            .string()
            .min(1, { message: "Quote is required" })
            .max(4000, { message: "Quote cannot exceed 4000 characters" }),
        imageAlt: zod_1.z
            .string()
            .max(200, { message: "Image alt text cannot exceed 200 characters" })
            .optional(),
        isActive: booleanStringSchema,
        image: zod_1.z
            .string()
            .url({ message: "Please provide a valid image URL" })
            .optional(),
    }),
});
exports.updateLeadershipValidation = zod_1.z.object({
    params: zod_1.z.object({}).optional(),
    query: zod_1.z.object({}).optional(),
    body: zod_1.z.object({
        name: zod_1.z
            .string()
            .min(1, { message: "Name cannot be empty" })
            .max(120, { message: "Name cannot exceed 120 characters" })
            .optional(),
        designation: zod_1.z
            .string()
            .min(1, { message: "Designation cannot be empty" })
            .max(150, { message: "Designation cannot exceed 150 characters" })
            .optional(),
        quote: zod_1.z
            .string()
            .min(1, { message: "Quote cannot be empty" })
            .max(4000, { message: "Quote cannot exceed 4000 characters" })
            .optional(),
        imageAlt: zod_1.z
            .string()
            .max(200, { message: "Image alt text cannot exceed 200 characters" })
            .optional(),
        isActive: booleanStringSchema,
        image: zod_1.z
            .string()
            .url({ message: "Please provide a valid image URL" })
            .optional(),
    }),
});
exports.idParamValidation = zod_1.z.object({
    id: zod_1.z
        .string()
        .min(1, { message: "Leadership ID is required" })
        .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid leadership ID format" }),
});
//# sourceMappingURL=leadership.validation.js.map