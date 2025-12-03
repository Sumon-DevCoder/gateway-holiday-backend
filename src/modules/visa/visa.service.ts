import { StatusCodes } from "http-status-codes";
import { CountryVisa } from "../../models/visas.model";
import { VisaType } from "../../models/visaType.model";
import ApiError from "../../utils/ApiError";
import { checkValidID } from "../../utils/checkValidID";
import APIFeatures from "../../utils/pagination";
import { ICountryVisa } from "./visa.interface";

interface CreateCountryVisaInput {
  countryName: string;
  visaTypes: string[]; // Input as string names, converted to ObjectIds in service
  processingFee?: number;
  processing_time?: string;
  required_document?: string;
  isActive?: boolean;
}

interface UpdateCountryVisaInput extends Partial<CreateCountryVisaInput> {}

const createCountryVisaIntoDB = async (
  payload: CreateCountryVisaInput
): Promise<ICountryVisa> => {
  try {
    // Check if visa information already exists for this country
    const existingCountry = await CountryVisa.findOne({
      countryName: payload.countryName,
    });

    if (existingCountry) {
      throw new ApiError(
        StatusCodes.CONFLICT,
        "Visa information already exists for this country"
      );
    }

    // Convert visa type names to ObjectIds
    const visaTypeIds = [];
    for (const visaTypeName of payload.visaTypes) {
      const visaType = await VisaType.findOne({
        name: visaTypeName,
        isActive: true,
      });

      if (!visaType) {
        throw new ApiError(
          StatusCodes.BAD_REQUEST,
          `Visa type "${visaTypeName}" not found or inactive`
        );
      }

      visaTypeIds.push(visaType._id);
    }

    // Set order for new visa (get max order and add 1)
    const maxOrderVisa = await CountryVisa.findOne({})
      .sort({ order: -1 })
      .select("order")
      .lean();
    const nextOrder =
      maxOrderVisa && typeof maxOrderVisa.order === "number"
        ? maxOrderVisa.order + 1
        : 1;

    // Create the visa with converted visa type IDs
    const visaData = {
      ...payload,
      visaTypes: visaTypeIds,
      order: nextOrder,
    };

    const result = await CountryVisa.create([visaData]);

    if (!result || result.length === 0) {
      throw new ApiError(
        StatusCodes.BAD_REQUEST,
        "Failed to create country visa"
      );
    }

    // Populate the visa types before returning
    const populatedResult = await CountryVisa.findById(result[0]?._id).populate(
      "visaTypes"
    );
    if (!populatedResult) {
      throw new ApiError(
        StatusCodes.BAD_REQUEST,
        "Failed to retrieve created country visa"
      );
    }
    return populatedResult;
  } catch (error) {
    throw error;
  }
};

const getAllCountryVisasFromDB = async (query: Record<string, any>) => {
  const apiFeatures = new APIFeatures(
    CountryVisa.find().populate("visaTypes").sort({ order: 1, countryName: 1 }),
    query
  );

  // Search functionality
  apiFeatures.search(["countryName"]);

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

const getSingleCountryVisaFromDB = async (
  id: string
): Promise<ICountryVisa | null> => {
  checkValidID(id);
  const result = await CountryVisa.findById(id).populate("visaTypes");
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Country visa not found");
  }
  return result;
};

const getCountryVisaByCountryNameFromDB = async (
  countryName: string
): Promise<ICountryVisa | null> => {
  const result = await CountryVisa.findOne({
    countryName: { $regex: new RegExp(countryName, "i") },
  }).populate("visaTypes");
  // Return null if not found instead of throwing error
  // This allows frontend to handle "no data" gracefully
  return result;
};

const updateCountryVisaIntoDB = async (
  id: string,
  payload: UpdateCountryVisaInput
): Promise<ICountryVisa | null> => {
  checkValidID(id);

  try {
    // Check if country name is being updated and if visa info already exists for new country
    if (payload.countryName) {
      const existingCountry = await CountryVisa.findOne({
        countryName: payload.countryName,
        _id: { $ne: id },
      });

      if (existingCountry) {
        throw new ApiError(
          StatusCodes.CONFLICT,
          "Visa information already exists for this country"
        );
      }
    }

    // Convert visa type names to ObjectIds if visaTypes are being updated
    let updateData: any = { ...payload };
    if (payload.visaTypes) {
      const visaTypeIds = [];
      for (const visaTypeName of payload.visaTypes) {
        const visaType = await VisaType.findOne({
          name: visaTypeName,
          isActive: true,
        });

        if (!visaType) {
          throw new ApiError(
            StatusCodes.BAD_REQUEST,
            `Visa type "${visaTypeName}" not found or inactive`
          );
        }

        visaTypeIds.push(visaType._id);
      }
      updateData.visaTypes = visaTypeIds;
    }

    const result = await CountryVisa.findByIdAndUpdate(id, updateData, {
      new: true,
    }).populate("visaTypes");

    if (!result) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Country visa not found");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

const deleteCountryVisaFromDB = async (
  id: string
): Promise<ICountryVisa | null> => {
  checkValidID(id);
  const result = await CountryVisa.findByIdAndDelete(id);
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Country visa not found");
  }
  return result;
};

const getActiveCountryVisasFromDB = async (): Promise<ICountryVisa[]> => {
  const result = await CountryVisa.find({ isActive: true })
    .populate("visaTypes")
    .sort({
      order: 1,
      countryName: 1,
    });
  return result;
};

const toggleCountryVisaStatusInDB = async (
  id: string,
  isActive: boolean
): Promise<ICountryVisa | null> => {
  checkValidID(id);
  const result = await CountryVisa.findByIdAndUpdate(
    id,
    { isActive },
    { new: true }
  ).populate("visaTypes");
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Country visa not found");
  }
  return result;
};

const getCountryVisasByVisaTypeFromDB = async (
  visaType: string
): Promise<ICountryVisa[]> => {
  const result = await CountryVisa.find({
    visaTypes: { $in: [visaType] },
    isActive: true,
  })
    .sort({ order: 1, countryName: 1 });
  return result;
};

const reorderCountryVisas = async (
  visaIds: string[]
): Promise<ICountryVisa[]> => {
  const updatePromises = visaIds.map((id, index) =>
    CountryVisa.findByIdAndUpdate(id, { order: index + 1 }, { new: true })
  );

  const updatedVisas = await Promise.all(updatePromises);

  return updatedVisas.filter(Boolean) as ICountryVisa[];
};

export const CountryVisaService = {
  createCountryVisaIntoDB,
  getAllCountryVisasFromDB,
  getSingleCountryVisaFromDB,
  getCountryVisaByCountryNameFromDB,
  updateCountryVisaIntoDB,
  deleteCountryVisaFromDB,
  getActiveCountryVisasFromDB,
  toggleCountryVisaStatusInDB,
  getCountryVisasByVisaTypeFromDB,
  reorderCountryVisas,
};
