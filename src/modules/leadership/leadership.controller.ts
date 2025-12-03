import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import ApiError from "../../utils/ApiError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import {
  ILeadershipCreate,
  ILeadershipUpdate,
} from "./leadership.interface";
import { LeadershipService } from "./leadership.service";

const getActiveLeadership = catchAsync(async (_req: Request, res: Response) => {
  const leadership = await LeadershipService.getActiveLeadership();

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Leadership highlight retrieved successfully",
    data: leadership,
  });
});

const getAllLeadership = catchAsync(async (_req: Request, res: Response) => {
  const leadershipList = await LeadershipService.getAllLeadership();

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Leadership highlights retrieved successfully",
    data: leadershipList,
  });
});

const getLeadershipById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params as { id?: string };

  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Leadership ID is required");
  }

  const leadership = await LeadershipService.getLeadershipById(id);

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Leadership highlight retrieved successfully",
    data: leadership,
  });
});

const normalizeBoolean = (value: unknown): boolean | undefined => {
  if (value === undefined) return undefined;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const trimmed = value.trim().toLowerCase();
    if (trimmed === "true") return true;
    if (trimmed === "false") return false;
  }
  return undefined;
};

const createLeadership = catchAsync(async (req: Request, res: Response) => {
  const { name, designation, quote, imageAlt, isActive } = req.body;

  let imageUrl = req.body.image as string | undefined;
  if (req.file?.path && req.file.path.trim() !== "") {
    imageUrl = req.file.path;
  }

  if (!imageUrl) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Leadership image is required");
  }

  const normalizedIsActive = normalizeBoolean(isActive);

  const payload: ILeadershipCreate = {
    name,
    designation,
    quote,
    image: imageUrl,
    imageAlt,
    ...(normalizedIsActive !== undefined && { isActive: normalizedIsActive }),
  };

  const leadership = await LeadershipService.createLeadership(payload);

  sendResponse(res, StatusCodes.CREATED, {
    success: true,
    message: "Leadership highlight created successfully",
    data: leadership,
  });
});

const updateLeadership = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params as { id?: string };

  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Leadership ID is required");
  }

  const { name, designation, quote, imageAlt, isActive } = req.body;

  const normalizedIsActive = normalizeBoolean(isActive);

  const payload: ILeadershipUpdate = {
    name,
    designation,
    quote,
    imageAlt,
    ...(normalizedIsActive !== undefined && { isActive: normalizedIsActive }),
  };

  if (req.file?.path && req.file.path.trim() !== "") {
    payload.image = req.file.path;
  } else if (typeof req.body.image === "string" && req.body.image.trim() !== "") {
    payload.image = req.body.image;
  }

  const leadership = await LeadershipService.updateLeadership(id, payload);

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Leadership highlight updated successfully",
    data: leadership,
  });
});

const deleteLeadership = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params as { id?: string };

  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Leadership ID is required");
  }

  const leadership = await LeadershipService.deleteLeadership(id);

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: "Leadership highlight deleted successfully",
    data: leadership,
  });
});

export const LeadershipController = {
  getActiveLeadership,
  getAllLeadership,
  getLeadershipById,
  createLeadership,
  updateLeadership,
  deleteLeadership,
};


