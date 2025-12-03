import { Document, Types } from "mongoose";
export interface ICountryVisa extends Document {
    countryName: string;
    visaTypes: Types.ObjectId[];
    processingFee?: number;
    processing_time?: string;
    required_document?: string;
    isActive?: boolean;
    order?: number;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=visa.interface.d.ts.map