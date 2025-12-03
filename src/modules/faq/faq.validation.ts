import { z } from "zod";

// FAQ validation schemas
export const createFaqZodSchema = z.object({
  body: z.object({
    question: z
      .string()
      .min(1, "Question is required")
      .min(5, "Question must be at least 5 characters")
      .max(500, "Question must not exceed 500 characters")
      .trim(),
    answer: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});

export const updateFaqZodSchema = z.object({
  body: z.object({
    question: z
      .string()
      .min(1, "Question is required")
      .min(5, "Question must be at least 5 characters")
      .max(500, "Question must not exceed 500 characters")
      .trim()
      .optional(),
    answer: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});

export const faqIdZodSchema = z.object({
  params: z.object({
    id: z
      .string()
      .min(1, "FAQ ID is required")
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid FAQ ID format"),
  }),
});

export const FaqValidation = {
  createFaqZodSchema,
  updateFaqZodSchema,
  faqIdZodSchema,
};
