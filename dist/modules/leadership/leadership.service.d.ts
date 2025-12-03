import { ILeadership, ILeadershipCreate, ILeadershipUpdate } from "./leadership.interface";
export declare const LeadershipService: {
    createLeadership: (payload: ILeadershipCreate) => Promise<ILeadership>;
    getActiveLeadership: () => Promise<ILeadership | null>;
    getAllLeadership: () => Promise<ILeadership[]>;
    getLeadershipById: (id: string) => Promise<ILeadership>;
    updateLeadership: (id: string, payload: ILeadershipUpdate) => Promise<ILeadership>;
    deleteLeadership: (id: string) => Promise<ILeadership>;
};
//# sourceMappingURL=leadership.service.d.ts.map