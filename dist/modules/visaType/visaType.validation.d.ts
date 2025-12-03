import { z } from "zod";
export declare const VisaTypeValidation: {
    createVisaTypeValidationSchema: z.ZodObject<{
        body: z.ZodObject<{
            name: z.ZodString;
            isActive: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    updateVisaTypeValidationSchema: z.ZodObject<{
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            isActive: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    toggleStatusValidationSchema: z.ZodObject<{
        body: z.ZodObject<{
            isActive: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip>;
};
//# sourceMappingURL=visaType.validation.d.ts.map