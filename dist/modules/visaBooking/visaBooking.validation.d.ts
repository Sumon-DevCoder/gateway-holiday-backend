import { z } from "zod";
export declare const zCreateVisaBooking: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodString;
        phone: z.ZodString;
        country: z.ZodString;
        visaType: z.ZodString;
        booking_type: z.ZodDefault<z.ZodOptional<z.ZodEnum<{
            query: "query";
            application: "application";
        }>>>;
        numberOfPersons: z.ZodDefault<z.ZodNumber>;
        applicationFee: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
        userId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const zUpdateVisaBooking: z.ZodObject<{
    body: z.ZodObject<{
        status: z.ZodEnum<{
            pending: "pending";
            contacted: "contacted";
            closed: "closed";
        }>;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=visaBooking.validation.d.ts.map