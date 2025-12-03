import { Document } from "mongoose";
export interface ILeadership extends Document {
    name: string;
    designation: string;
    quote: string;
    image: string;
    imageAlt?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface ILeadershipCreate {
    name: string;
    designation: string;
    quote: string;
    image: string;
    imageAlt?: string;
    isActive?: boolean;
}
export interface ILeadershipUpdate {
    name?: string;
    designation?: string;
    quote?: string;
    image?: string;
    imageAlt?: string;
    isActive?: boolean;
}
//# sourceMappingURL=leadership.interface.d.ts.map