import { z } from "zod";

const booleanStringSchema = z
  .union([
    z.boolean(),
    z
      .string()
      .min(1)
      .refine(
        (value) => ["true", "false"].includes(value.trim().toLowerCase()),
        { message: "isActive must be true or false" }
      ),
  ])
  .optional();

export const createLeadershipValidation = z.object({
  params: z.object({}).optional(),
  query: z.object({}).optional(),
  body: z.object({
    name: z
      .string()
      .min(1, { message: "Name is required" })
      .max(120, { message: "Name cannot exceed 120 characters" }),
    designation: z
      .string()
      .min(1, { message: "Designation is required" })
      .max(150, { message: "Designation cannot exceed 150 characters" }),
    quote: z
      .string()
      .min(1, { message: "Quote is required" })
      .max(4000, { message: "Quote cannot exceed 4000 characters" }),
    imageAlt: z
      .string()
      .max(200, { message: "Image alt text cannot exceed 200 characters" })
      .optional(),
    isActive: booleanStringSchema,
    image: z
      .string()
      .url({ message: "Please provide a valid image URL" })
      .optional(),
  }),
});

export const updateLeadershipValidation = z.object({
  params: z.object({}).optional(),
  query: z.object({}).optional(),
  body: z.object({
    name: z
      .string()
      .min(1, { message: "Name cannot be empty" })
      .max(120, { message: "Name cannot exceed 120 characters" })
      .optional(),
    designation: z
      .string()
      .min(1, { message: "Designation cannot be empty" })
      .max(150, { message: "Designation cannot exceed 150 characters" })
      .optional(),
    quote: z
      .string()
      .min(1, { message: "Quote cannot be empty" })
      .max(4000, { message: "Quote cannot exceed 4000 characters" })
      .optional(),
    imageAlt: z
      .string()
      .max(200, { message: "Image alt text cannot exceed 200 characters" })
      .optional(),
    isActive: booleanStringSchema,
    image: z
      .string()
      .url({ message: "Please provide a valid image URL" })
      .optional(),
  }),
});

export const idParamValidation = z.object({
  id: z
    .string()
    .min(1, { message: "Leadership ID is required" })
    .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid leadership ID format" }),
});


