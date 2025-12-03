import { INewsletter } from "../../models/newsletter.model";
export declare const NewsletterService: {
    subscribeToNewsletter: (email: string, ipAddress?: string) => Promise<INewsletter>;
    getAllSubscribers: (page?: number, limit?: number, sortBy?: string, sortOrder?: "asc" | "desc", search?: string) => Promise<{
        subscribers: INewsletter[];
        totalSubscribers: number;
        totalPages: number;
        currentPage: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    }>;
    getSubscriberById: (subscriberId: string) => Promise<INewsletter>;
    deleteSubscriberById: (subscriberId: string) => Promise<void>;
    getNewsletterStats: () => Promise<{
        totalSubscribers: number;
        todaySubscribers: number;
        weekSubscribers: number;
        monthSubscribers: number;
    }>;
};
//# sourceMappingURL=newsletter.service.d.ts.map