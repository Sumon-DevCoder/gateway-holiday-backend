import mongoose, { model, Schema } from "mongoose";
import { ICountryVisa } from "../modules/visa/visa.interface";

const countryVisaSchema = new Schema<ICountryVisa>(
  {
    countryName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    visaTypes: [
      {
        type: Schema.Types.ObjectId,
        ref: "VisaType",
        required: true,
      },
    ],
    processingFee: {
      type: Number,
      min: 0,
    },
    processing_time: {
      type: String,
      trim: true,
    },
    required_document: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: { type: Number, default: 0 }, // manual ordering field for drag-and-drop
  },
  { timestamps: true }
);

export const CountryVisa =
  (mongoose.models.CountryVisa as mongoose.Model<ICountryVisa>) ||
  model<ICountryVisa>("CountryVisa", countryVisaSchema);
