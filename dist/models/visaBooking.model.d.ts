import { Types } from "mongoose";
export interface IVisaBooking {
    _id?: Types.ObjectId;
    userId?: Types.ObjectId;
    name: string;
    email: string;
    phone: string;
    country: string;
    visaType: string;
    booking_type: "query" | "application";
    numberOfPersons: number;
    applicationFee: number;
    transactionId?: string;
    paymentStatus: "pending" | "paid" | "failed" | "refunded";
    paymentMethod?: string;
    paymentGateway?: string;
    sslcommerz: {
        sessionKey?: string;
        GatewayPageURL?: string;
        transactionId?: string;
        amount?: number;
        currency?: string;
        bankTransactionId?: string;
        cardType?: string;
        cardNo?: string;
        cardIssuer?: string;
        cardBrand?: string;
        cardCategory?: string;
        storeAmount?: number;
        validatedOn?: Date;
        status?: string;
        error?: string;
    };
    status: "pending" | "contacted" | "closed";
    ipAddress?: string;
    userAgent?: string;
    createdAt?: Date;
    updatedAt?: Date;
    paidAt?: Date;
    contactedAt?: Date;
    closedAt?: Date;
}
export declare const VisaBooking: import("mongoose").Model<IVisaBooking, {}, {}, {}, import("mongoose").Document<unknown, {}, IVisaBooking, {}, {}> & IVisaBooking & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=visaBooking.model.d.ts.map