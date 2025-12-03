"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsletterValidation = void 0;
const zod_1 = require("zod");
const subscribeNewsletterValidation = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z
            .string()
            .min(1, { message: "Email is required" })
            .email({ message: "Please provide a valid email address" })
            .toLowerCase()
            .trim(),
    }),
});
const getSubscriberByIdValidation = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z
            .string()
            .min(1, { message: "Subscriber ID is required" })
            .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid subscriber ID format" }),
    }),
});
exports.NewsletterValidation = {
    subscribeNewsletterValidation,
    getSubscriberByIdValidation,
};
//# sourceMappingURL=newsletter.validation.js.map