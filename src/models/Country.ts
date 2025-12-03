import mongoose, { Document, Schema } from "mongoose";

export interface ICountry extends Document {
  name: string; // e.g. "Bangladesh"

  imageUrl: string; // single Cloudinary URL for country image

  isTop: boolean; // whether this is a top/featured country

  order: number; // manual ordering field for drag-and-drop

  createdAt: Date;
  updatedAt: Date;
}

const CountrySchema = new Schema<ICountry>(
  {
    name: { type: String, required: true, unique: true },

    imageUrl: { type: String, required: true },

    isTop: { type: Boolean, default: false },

    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Country ||
  mongoose.model<ICountry>("Country", CountrySchema);
