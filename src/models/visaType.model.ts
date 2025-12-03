import mongoose, { model, Schema } from "mongoose";

export interface IVisaType extends Document {
  name: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const visaTypeSchema = new Schema<IVisaType>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const VisaType =
  (mongoose.models.VisaType as mongoose.Model<IVisaType>) ||
  model<IVisaType>("VisaType", visaTypeSchema);
