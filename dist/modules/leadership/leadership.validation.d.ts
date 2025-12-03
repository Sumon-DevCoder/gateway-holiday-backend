import { z } from "zod";
export declare const createLeadershipValidation: z.ZodObject<{
    params: z.ZodOptional<z.ZodObject<{}, z.core.$strip>>;
    query: z.ZodOptional<z.ZodObject<{}, z.core.$strip>>;
    body: z.ZodObject<{
        name: z.ZodString;
        designation: z.ZodString;
        quote: z.ZodString;
        imageAlt: z.ZodOptional<z.ZodString>;
        isActive: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString]>>;
        image: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateLeadershipValidation: z.ZodObject<{
    params: z.ZodOptional<z.ZodObject<{}, z.core.$strip>>;
    query: z.ZodOptional<z.ZodObject<{}, z.core.$strip>>;
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        designation: z.ZodOptional<z.ZodString>;
        quote: z.ZodOptional<z.ZodString>;
        imageAlt: z.ZodOptional<z.ZodString>;
        isActive: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString]>>;
        image: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const idParamValidation: z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=leadership.validation.d.ts.map