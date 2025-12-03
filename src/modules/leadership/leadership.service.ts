import { StatusCodes } from "http-status-codes";
import { Leadership } from "../../models/leadership.model";
import ApiError from "../../utils/ApiError";
import { ILeadership, ILeadershipCreate, ILeadershipUpdate } from "./leadership.interface";

const createLeadership = async (
  payload: ILeadershipCreate
): Promise<ILeadership> => {
  try {
    const leadership = await Leadership.create(payload);
    return leadership;
  } catch (error) {
    throw new ApiError(
      StatusCodes.BAD_REQUEST,
      "Failed to create leadership highlight"
    );
  }
};

const getActiveLeadership = async (): Promise<ILeadership | null> => {
  const leadership = await Leadership.findOne({ isActive: true }).sort({
    updatedAt: -1,
  });
  return leadership;
};

const getAllLeadership = async (): Promise<ILeadership[]> => {
  const leadershipList = await Leadership.find().sort({ createdAt: -1 });
  return leadershipList;
};

const getLeadershipById = async (id: string): Promise<ILeadership> => {
  const leadership = await Leadership.findById(id);
  if (!leadership) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Leadership highlight not found");
  }
  return leadership;
};

const updateLeadership = async (
  id: string,
  payload: ILeadershipUpdate
): Promise<ILeadership> => {
  const leadership = await Leadership.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!leadership) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Leadership highlight not found");
  }
  return leadership;
};

const deleteLeadership = async (id: string): Promise<ILeadership> => {
  const leadership = await Leadership.findByIdAndDelete(id);
  if (!leadership) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Leadership highlight not found");
  }
  return leadership;
};

export const LeadershipService = {
  createLeadership,
  getActiveLeadership,
  getAllLeadership,
  getLeadershipById,
  updateLeadership,
  deleteLeadership,
};


