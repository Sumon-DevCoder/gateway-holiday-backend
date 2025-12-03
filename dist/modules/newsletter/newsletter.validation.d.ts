import { z } from "zod";
export declare const NewsletterValidation: {
    subscribeNewsletterValidation: z.ZodObject<{
        body: z.ZodObject<{
            email: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
    getSubscriberByIdValidation: z.ZodObject<{
        params: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
};
//# sourceMappingURL=newsletter.validation.d.ts.map