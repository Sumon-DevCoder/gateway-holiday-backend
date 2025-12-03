// import mongoose, { Document, Schema } from "mongoose";

// export interface ITourCategory extends Document {
//   category_name: string;
//   img?: string; // Cloudinary URL
//   description?: string;
//   createdAt: Date;
//   updatedAt: Date;
// }

// const TourCategorySchema = new Schema<ITourCategory>(
//   {
//     category_name: {
//       type: String,
//       required: [true, "Category name is required"],
//       trim: true,
//       unique: true,
//     },
//     img: {
//       type: String, // Cloudinary secure_url
//     },
//     description: {
//       type: String,
//       trim: true,
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.models.TourCategory ||
//   mongoose.model<ITourCategory>("TourCategory", TourCategorySchema);

import mongoose, { Document, Model, Schema } from "mongoose";

export interface ITourCategory extends Document {
  category_name: string;
  img?: string; // Cloudinary URL
  description?: string;
  order: number; // manual ordering field for drag-and-drop
  createdAt: Date;
  updatedAt: Date;
}

const TourCategorySchema = new Schema<ITourCategory>(
  {
    category_name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      unique: true,
    },
    img: {
      type: String, // Cloudinary secure_url
    },
    description: {
      type: String,
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Check if the model already exists to prevent OverwriteModelError
const TourCategoryModel: Model<ITourCategory> =
  mongoose.models.TourCategory ||
  mongoose.model<ITourCategory>("TourCategory", TourCategorySchema);

export default TourCategoryModel;
