import { Document } from "mongoose";
export interface IFaq extends Document {
    question: string;
    answer: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface IFaqFilters {
    search?: string;
    isActive?: boolean;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}
export interface IFaqStats {
    total: number;
    active: number;
    inactive: number;
}
//# sourceMappingURL=faq.interface.d.ts.map