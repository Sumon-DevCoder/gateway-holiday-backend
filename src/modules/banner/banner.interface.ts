import { Document } from "mongoose";

export interface IBanner extends Document {
  title: string;
  description: string;
  backgroundImage: string; // Single image URL
  createdAt: Date;
  updatedAt: Date;
}
