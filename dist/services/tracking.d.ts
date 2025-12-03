/**
 * Track Purchase Event (Booking Complete)
 */
export declare function trackPurchase(params: {
    transactionId: string;
    value: number;
    currency: string;
    userId?: string;
    userEmail?: string;
    items?: Array<{
        id: string;
        name: string;
        price?: number;
        quantity?: number;
    }>;
    clientIp?: string;
    userAgent?: string;
}): Promise<void>;
/**
 * Track Lead Event (Form Submission, Contact)
 */
export declare function trackLead(params: {
    leadType: string;
    userId?: string;
    userEmail?: string;
    value?: number;
    currency?: string;
    clientIp?: string;
    userAgent?: string;
}): Promise<void>;
/**
 * Track PageView Event
 */
export declare function trackPageView(params: {
    pagePath: string;
    pageTitle?: string;
    userId?: string;
    clientIp?: string;
    userAgent?: string;
}): Promise<void>;
/**
 * Track Custom Event
 */
export declare function trackCustomEvent(params: {
    eventName: string;
    userId?: string;
    userEmail?: string;
    parameters?: Record<string, any>;
    clientIp?: string;
    userAgent?: string;
}): Promise<void>;
/**
 * Track InitiateCheckout Event
 */
export declare function trackInitiateCheckout(params: {
    userId?: string;
    userEmail?: string;
    value: number;
    currency: string;
    items?: Array<{
        id: string;
        name: string;
        price?: number;
        quantity?: number;
    }>;
    clientIp?: string;
    userAgent?: string;
}): Promise<void>;
export declare const trackingService: {
    trackPurchase: typeof trackPurchase;
    trackLead: typeof trackLead;
    trackPageView: typeof trackPageView;
    trackCustomEvent: typeof trackCustomEvent;
    trackInitiateCheckout: typeof trackInitiateCheckout;
};
//# sourceMappingURL=tracking.d.ts.map