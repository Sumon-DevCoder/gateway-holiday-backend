import mongoose, { Schema } from "mongoose";
import { ILeadership } from "../modules/leadership/leadership.interface";

const leadershipSchema = new Schema<ILeadership>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [120, "Name cannot exceed 120 characters"],
    },
    designation: {
      type: String,
      required: [true, "Designation is required"],
      trim: true,
      maxlength: [150, "Designation cannot exceed 150 characters"],
    },
    quote: {
      type: String,
      required: [true, "Quote is required"],
      trim: true,
      maxlength: [4000, "Quote cannot exceed 4000 characters"],
    },
    image: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
    },
    imageAlt: {
      type: String,
      trim: true,
      default: "",
      maxlength: [200, "Image alt text cannot exceed 200 characters"],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

leadershipSchema.index({ isActive: 1, updatedAt: -1 });

export const Leadership =
  (mongoose.models.Leadership as mongoose.Model<ILeadership>) ||
  mongoose.model<ILeadership>("Leadership", leadershipSchema);


