import { StatusCodes } from "http-status-codes";
import { VisaType } from "../../models/visaType.model";
import ApiError from "../../utils/ApiError";
import { checkValidID } from "../../utils/checkValidID";
import APIFeatures from "../../utils/pagination";
import { IVisaType } from "./visaType.interface";

interface CreateVisaTypeInput {
  name: string;
  isActive?: boolean;
}

interface UpdateVisaTypeInput extends Partial<CreateVisaTypeInput> {}

const createVisaTypeIntoDB = async (
  payload: CreateVisaTypeInput
): Promise<IVisaType> => {
  try {
    // Check if visa type already exists
    const existingVisaType = await VisaType.findOne({
      name: payload.name,
    });

    if (existingVisaType) {
      throw new ApiError(StatusCodes.CONFLICT, "Visa type already exists");
    }

    const result = await VisaType.create([payload]);

    if (!result || result.length === 0) {
      throw new ApiError(StatusCodes.BAD_REQUEST, "Failed to create visa type");
    }

    return result[0]!;
  } catch (error) {
    throw error;
  }
};

const getAllVisaTypesFromDB = async (query: Record<string, any>) => {
  const apiFeatures = new APIFeatures(VisaType.find(), query);

  // Search functionality
  apiFeatures.search(["name"]);

  // Filter functionality
  apiFeatures.filter();

  // Get pagination info
  const paginationInfo = await apiFeatures.pagination();

  // Execute query
  const result = await apiFeatures.query;

  return {
    data: result,
    pagination: {
      page: paginationInfo.currentPage,
      limit: paginationInfo.limit,
      total: paginationInfo.total,
      pages: paginationInfo.totalPages,
    },
  };
};

const getSingleVisaTypeFromDB = async (
  id: string
): Promise<IVisaType | null> => {
  checkValidID(id);
  const result = await VisaType.findById(id);
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Visa type not found");
  }
  return result;
};

const updateVisaTypeIntoDB = async (
  id: string,
  payload: UpdateVisaTypeInput
): Promise<IVisaType | null> => {
  checkValidID(id);

  try {
    // Check if name is being updated and if visa type already exists
    if (payload.name) {
      const existingVisaType = await VisaType.findOne({
        name: payload.name,
        _id: { $ne: id },
      });

      if (existingVisaType) {
        throw new ApiError(StatusCodes.CONFLICT, "Visa type already exists");
      }
    }

    const result = await VisaType.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!result) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Visa type not found");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

const deleteVisaTypeFromDB = async (id: string): Promise<IVisaType | null> => {
  checkValidID(id);
  const result = await VisaType.findByIdAndDelete(id);
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Visa type not found");
  }
  return result;
};

const getActiveVisaTypesFromDB = async (): Promise<IVisaType[]> => {
  const result = await VisaType.find({ isActive: true }).sort({
    name: 1,
  });
  return result;
};

const toggleVisaTypeStatusInDB = async (
  id: string,
  isActive: boolean
): Promise<IVisaType | null> => {
  checkValidID(id);
  const result = await VisaType.findByIdAndUpdate(
    id,
    { isActive },
    { new: true }
  );
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Visa type not found");
  }
  return result;
};

export const VisaTypeService = {
  createVisaTypeIntoDB,
  getAllVisaTypesFromDB,
  getSingleVisaTypeFromDB,
  updateVisaTypeIntoDB,
  deleteVisaTypeFromDB,
  getActiveVisaTypesFromDB,
  toggleVisaTypeStatusInDB,
};
