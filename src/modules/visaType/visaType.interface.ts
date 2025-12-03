import { Document } from "mongoose";

export interface IVisaType extends Document {
  name: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
