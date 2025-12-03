import { Request, Response } from "express";
declare class VisaBookingController {
    createVisaBooking: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getVisaBookings: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getVisaBookingById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    updateVisaBookingStatus: (req: Request, res: Response, next: import("express").NextFunction) => void;
    deleteVisaBooking: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getVisaBookingStats: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getVisaBookingByTransactionId: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getMyVisaBookings: (req: Request, res: Response, next: import("express").NextFunction) => void;
    getMyVisaBookingById: (req: Request, res: Response, next: import("express").NextFunction) => void;
    handlePaymentSuccess: (req: Request, res: Response, next: import("express").NextFunction) => void;
    handlePaymentFail: (req: Request, res: Response, next: import("express").NextFunction) => void;
    handlePaymentCancel: (req: Request, res: Response, next: import("express").NextFunction) => void;
    handlePaymentIPN: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
declare const _default: VisaBookingController;
export default _default;
//# sourceMappingURL=visaBooking.controller.d.ts.map