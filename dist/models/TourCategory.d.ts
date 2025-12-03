import { Document, Model } from "mongoose";
export interface ITourCategory extends Document {
    category_name: string;
    img?: string;
    description?: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}
declare const TourCategoryModel: Model<ITourCategory>;
export default TourCategoryModel;
//# sourceMappingURL=TourCategory.d.ts.map