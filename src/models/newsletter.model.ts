import mongoose, { Schema, model } from "mongoose";

export interface INewsletter {
  _id?: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const newsletterSchema = new Schema<INewsletter>(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Create indexes for better query performance
newsletterSchema.index({ email: 1 }, { unique: true });
newsletterSchema.index({ createdAt: -1 });

export const Newsletter =
  (mongoose.models.Newsletter as mongoose.Model<INewsletter>) ||
  model<INewsletter>("Newsletter", newsletterSchema);
