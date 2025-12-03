"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountryVisaService = void 0;
const http_status_codes_1 = require("http-status-codes");
const visas_model_1 = require("../../models/visas.model");
const visaType_model_1 = require("../../models/visaType.model");
const ApiError_1 = __importDefault(require("../../utils/ApiError"));
const checkValidID_1 = require("../../utils/checkValidID");
const pagination_1 = __importDefault(require("../../utils/pagination"));
const createCountryVisaIntoDB = async (payload) => {
    try {
        // Check if visa information already exists for this country
        const existingCountry = await visas_model_1.CountryVisa.findOne({
            countryName: payload.countryName,
        });
        if (existingCountry) {
            throw new ApiError_1.default(http_status_codes_1.StatusCodes.CONFLICT, "Visa information already exists for this country");
        }
        // Convert visa type names to ObjectIds
        const visaTypeIds = [];
        for (const visaTypeName of payload.visaTypes) {
            const visaType = await visaType_model_1.VisaType.findOne({
                name: visaTypeName,
                isActive: true,
            });
            if (!visaType) {
                throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, `Visa type "${visaTypeName}" not found or inactive`);
            }
            visaTypeIds.push(visaType._id);
        }
        // Set order for new visa (get max order and add 1)
        const maxOrderVisa = await visas_model_1.CountryVisa.findOne({})
            .sort({ order: -1 })
            .select("order")
            .lean();
        const nextOrder = maxOrderVisa && typeof maxOrderVisa.order === "number"
            ? maxOrderVisa.order + 1
            : 1;
        // Create the visa with converted visa type IDs
        const visaData = {
            ...payload,
            visaTypes: visaTypeIds,
            order: nextOrder,
        };
        const result = await visas_model_1.CountryVisa.create([visaData]);
        if (!result || result.length === 0) {
            throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Failed to create country visa");
        }
        // Populate the visa types before returning
        const populatedResult = await visas_model_1.CountryVisa.findById(result[0]?._id).populate("visaTypes");
        if (!populatedResult) {
            throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Failed to retrieve created country visa");
        }
        return populatedResult;
    }
    catch (error) {
        throw error;
    }
};
const getAllCountryVisasFromDB = async (query) => {
    const apiFeatures = new pagination_1.default(visas_model_1.CountryVisa.find().populate("visaTypes").sort({ order: 1, countryName: 1 }), query);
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
const getSingleCountryVisaFromDB = async (id) => {
    (0, checkValidID_1.checkValidID)(id);
    const result = await visas_model_1.CountryVisa.findById(id).populate("visaTypes");
    if (!result) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Country visa not found");
    }
    return result;
};
const getCountryVisaByCountryNameFromDB = async (countryName) => {
    const result = await visas_model_1.CountryVisa.findOne({
        countryName: { $regex: new RegExp(countryName, "i") },
    }).populate("visaTypes");
    // Return null if not found instead of throwing error
    // This allows frontend to handle "no data" gracefully
    return result;
};
const updateCountryVisaIntoDB = async (id, payload) => {
    (0, checkValidID_1.checkValidID)(id);
    try {
        // Check if country name is being updated and if visa info already exists for new country
        if (payload.countryName) {
            const existingCountry = await visas_model_1.CountryVisa.findOne({
                countryName: payload.countryName,
                _id: { $ne: id },
            });
            if (existingCountry) {
                throw new ApiError_1.default(http_status_codes_1.StatusCodes.CONFLICT, "Visa information already exists for this country");
            }
        }
        // Convert visa type names to ObjectIds if visaTypes are being updated
        let updateData = { ...payload };
        if (payload.visaTypes) {
            const visaTypeIds = [];
            for (const visaTypeName of payload.visaTypes) {
                const visaType = await visaType_model_1.VisaType.findOne({
                    name: visaTypeName,
                    isActive: true,
                });
                if (!visaType) {
                    throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, `Visa type "${visaTypeName}" not found or inactive`);
                }
                visaTypeIds.push(visaType._id);
            }
            updateData.visaTypes = visaTypeIds;
        }
        const result = await visas_model_1.CountryVisa.findByIdAndUpdate(id, updateData, {
            new: true,
        }).populate("visaTypes");
        if (!result) {
            throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Country visa not found");
        }
        return result;
    }
    catch (error) {
        throw error;
    }
};
const deleteCountryVisaFromDB = async (id) => {
    (0, checkValidID_1.checkValidID)(id);
    const result = await visas_model_1.CountryVisa.findByIdAndDelete(id);
    if (!result) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Country visa not found");
    }
    return result;
};
const getActiveCountryVisasFromDB = async () => {
    const result = await visas_model_1.CountryVisa.find({ isActive: true })
        .populate("visaTypes")
        .sort({
        order: 1,
        countryName: 1,
    });
    return result;
};
const toggleCountryVisaStatusInDB = async (id, isActive) => {
    (0, checkValidID_1.checkValidID)(id);
    const result = await visas_model_1.CountryVisa.findByIdAndUpdate(id, { isActive }, { new: true }).populate("visaTypes");
    if (!result) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Country visa not found");
    }
    return result;
};
const getCountryVisasByVisaTypeFromDB = async (visaType) => {
    const result = await visas_model_1.CountryVisa.find({
        visaTypes: { $in: [visaType] },
        isActive: true,
    })
        .sort({ order: 1, countryName: 1 });
    return result;
};
const reorderCountryVisas = async (visaIds) => {
    const updatePromises = visaIds.map((id, index) => visas_model_1.CountryVisa.findByIdAndUpdate(id, { order: index + 1 }, { new: true }));
    const updatedVisas = await Promise.all(updatePromises);
    return updatedVisas.filter(Boolean);
};
exports.CountryVisaService = {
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
//# sourceMappingURL=visa.service.js.map