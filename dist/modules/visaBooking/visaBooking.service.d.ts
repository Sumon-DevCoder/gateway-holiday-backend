import { IVisaBooking } from "../../models/visaBooking.model";
import { PaginationResult } from "../../utils/pagination";
interface CreateVisaBookingInput {
    name: string;
    email: string;
    phone: string;
    country: string;
    visaType: string;
    booking_type?: "query" | "application";
    numberOfPersons?: number;
    applicationFee?: number;
    ipAddress?: string;
    userAgent?: string;
}
interface UpdateVisaBookingInput {
    status: "pending" | "contacted" | "closed";
}
interface GetVisaBookingsOptions {
    page?: number;
    limit?: number;
    search?: string;
    status?: "pending" | "contacted" | "closed";
    booking_type?: "query" | "application";
    country?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}
declare class VisaBookingService {
    createVisaBookingAndInitiatePayment(input: CreateVisaBookingInput, ipAddress: string, userAgent: string, userId?: string): Promise<{
        booking: IVisaBooking;
        paymentUrl: string;
        sessionKey: string;
    }>;
    createVisaBooking(input: CreateVisaBookingInput): Promise<{
        booking: IVisaBooking;
        paymentUrl: string;
        sessionKey: string;
    }>;
    getVisaBookings(options: GetVisaBookingsOptions): Promise<PaginationResult<IVisaBooking>>;
    getVisaBookingById(id: string): Promise<IVisaBooking>;
    updateVisaBookingStatus(id: string, input: UpdateVisaBookingInput): Promise<IVisaBooking>;
    findVisaBookingByTransactionId(transactionId: string): Promise<IVisaBooking | null>;
    verifyVisaBookingPayment(transactionId: string): Promise<{
        booking: IVisaBooking;
        isValid: boolean;
        validation?: any;
    }>;
    deleteVisaBooking(id: string): Promise<void>;
    getUserVisaBookings(userId: string, query: any): Promise<{
        data: IVisaBooking[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
        };
    }>;
    getUserVisaBookingById(bookingId: string, userId: string): Promise<IVisaBooking>;
    getVisaBookingStats(): Promise<{
        total: number;
        pending: number;
        contacted: number;
        closed: number;
    }>;
}
declare const _default: VisaBookingService;
export default _default;
//# sourceMappingURL=visaBooking.service.d.ts.map