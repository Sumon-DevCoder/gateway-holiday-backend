import mongoose from "mongoose";
export interface IVisaType extends Document {
    name: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const VisaType: mongoose.Model<IVisaType, {}, {}, {}, mongoose.Document<unknown, {}, IVisaType, {}, {}> & IVisaType & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>;
//# sourceMappingURL=visaType.model.d.ts.map