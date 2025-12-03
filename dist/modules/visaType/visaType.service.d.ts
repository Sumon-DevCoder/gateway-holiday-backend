import { IVisaType } from "./visaType.interface";
interface CreateVisaTypeInput {
    name: string;
    isActive?: boolean;
}
interface UpdateVisaTypeInput extends Partial<CreateVisaTypeInput> {
}
export declare const VisaTypeService: {
    createVisaTypeIntoDB: (payload: CreateVisaTypeInput) => Promise<IVisaType>;
    getAllVisaTypesFromDB: (query: Record<string, any>) => Promise<{
        data: (import("mongoose").Document<unknown, {}, import("../../models/visaType.model").IVisaType, {}, {}> & import("../../models/visaType.model").IVisaType & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            pages: number;
        };
    }>;
    getSingleVisaTypeFromDB: (id: string) => Promise<IVisaType | null>;
    updateVisaTypeIntoDB: (id: string, payload: UpdateVisaTypeInput) => Promise<IVisaType | null>;
    deleteVisaTypeFromDB: (id: string) => Promise<IVisaType | null>;
    getActiveVisaTypesFromDB: () => Promise<IVisaType[]>;
    toggleVisaTypeStatusInDB: (id: string, isActive: boolean) => Promise<IVisaType | null>;
};
export {};
//# sourceMappingURL=visaType.service.d.ts.map