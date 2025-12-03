import { z } from "zod";

const createVisaTypeValidationSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Visa type name is required"),
    isActive: z.boolean().optional().default(true),
  }),
});

const updateVisaTypeValidationSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Visa type name is required").optional(),
    isActive: z.boolean().optional(),
  }),
});

const toggleStatusValidationSchema = z.object({
  body: z.object({
    isActive: z.boolean({
      message: "isActive is required",
    }),
  }),
});

export const VisaTypeValidation = {
  createVisaTypeValidationSchema,
  updateVisaTypeValidationSchema,
  toggleStatusValidationSchema,
};
