import mongoose from "mongoose";
export interface INewsletter {
    _id?: string;
    email: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const Newsletter: mongoose.Model<INewsletter, {}, {}, {}, mongoose.Document<unknown, {}, INewsletter, {}, {}> & INewsletter & Required<{
    _id: string;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=newsletter.model.d.ts.map