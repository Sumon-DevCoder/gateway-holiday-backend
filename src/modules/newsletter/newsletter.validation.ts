import { z } from "zod";

const subscribeNewsletterValidation = z.object({
  body: z.object({
    email: z
      .string()
      .min(1, { message: "Email is required" })
      .email({ message: "Please provide a valid email address" })
      .toLowerCase()
      .trim(),
  }),
});

const getSubscriberByIdValidation = z.object({
  params: z.object({
    id: z
      .string()
      .min(1, { message: "Subscriber ID is required" })
      .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid subscriber ID format" }),
  }),
});

export const NewsletterValidation = {
  subscribeNewsletterValidation,
  getSubscriberByIdValidation,
};
