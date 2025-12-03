import mongoose, { Document } from "mongoose";
export interface IFaq extends Document {
    question: string;
    answer: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Faq: mongoose.Model<IFaq, {}, {}, {}, mongoose.Document<unknown, {}, IFaq, {}, {}> & IFaq & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=faq.model.d.ts.map