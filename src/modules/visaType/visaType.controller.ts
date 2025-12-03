import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import ApiError from "../../utils/ApiError";
import catchAsync from "../../utils/catchAsync";
import { VisaTypeService } from "./visaType.service";

const createVisaType = catchAsync(async (req: Request, res: Response) => {
  const result = await VisaTypeService.createVisaTypeIntoDB(req.body);

  res.status(StatusCodes.CREATED).json({
    success: true,
    statusCode: StatusCodes.CREATED,
    message: "Visa type created successfully",
    data: result,
  });
});

const getAllVisaTypes = catchAsync(async (req: Request, res: Response) => {
  const result = await VisaTypeService.getAllVisaTypesFromDB(req.query);

  res.status(StatusCodes.OK).json({
    success: true,
    statusCode: StatusCodes.OK,
    message: "Visa types retrieved successfully",
    data: result.data,
    pagination: result.pagination,
  });
});

const getSingleVisaType = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Visa type ID is required");
  }
  const result = await VisaTypeService.getSingleVisaTypeFromDB(id);

  res.status(StatusCodes.OK).json({
    success: true,
    statusCode: StatusCodes.OK,
    message: "Visa type retrieved successfully",
    data: result,
  });
});

const updateVisaType = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Visa type ID is required");
  }
  const result = await VisaTypeService.updateVisaTypeIntoDB(id, req.body);

  res.status(StatusCodes.OK).json({
    success: true,
    statusCode: StatusCodes.OK,
    message: "Visa type updated successfully",
    data: result,
  });
});

const deleteVisaType = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Visa type ID is required");
  }
  const result = await VisaTypeService.deleteVisaTypeFromDB(id);

  res.status(StatusCodes.OK).json({
    success: true,
    statusCode: StatusCodes.OK,
    message: "Visa type deleted successfully",
    data: result,
  });
});

const getActiveVisaTypes = catchAsync(async (req: Request, res: Response) => {
  const result = await VisaTypeService.getActiveVisaTypesFromDB();

  res.status(StatusCodes.OK).json({
    success: true,
    statusCode: StatusCodes.OK,
    message: "Active visa types retrieved successfully",
    data: result,
  });
});

const toggleVisaTypeStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { isActive } = req.body;
  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Visa type ID is required");
  }
  const result = await VisaTypeService.toggleVisaTypeStatusInDB(id, isActive);

  res.status(StatusCodes.OK).json({
    success: true,
    statusCode: StatusCodes.OK,
    message: `Visa type ${isActive ? "activated" : "deactivated"} successfully`,
    data: result,
  });
});

export const VisaTypeController = {
  createVisaType,
  getAllVisaTypes,
  getSingleVisaType,
  updateVisaType,
  deleteVisaType,
  getActiveVisaTypes,
  toggleVisaTypeStatus,
};
