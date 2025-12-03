"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisaTypeService = void 0;
const http_status_codes_1 = require("http-status-codes");
const visaType_model_1 = require("../../models/visaType.model");
const ApiError_1 = __importDefault(require("../../utils/ApiError"));
const checkValidID_1 = require("../../utils/checkValidID");
const pagination_1 = __importDefault(require("../../utils/pagination"));
const createVisaTypeIntoDB = async (payload) => {
    try {
        // Check if visa type already exists
        const existingVisaType = await visaType_model_1.VisaType.findOne({
            name: payload.name,
        });
        if (existingVisaType) {
            throw new ApiError_1.default(http_status_codes_1.StatusCodes.CONFLICT, "Visa type already exists");
        }
        const result = await visaType_model_1.VisaType.create([payload]);
        if (!result || result.length === 0) {
            throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Failed to create visa type");
        }
        return result[0];
    }
    catch (error) {
        throw error;
    }
};
const getAllVisaTypesFromDB = async (query) => {
    const apiFeatures = new pagination_1.default(visaType_model_1.VisaType.find(), query);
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
const getSingleVisaTypeFromDB = async (id) => {
    (0, checkValidID_1.checkValidID)(id);
    const result = await visaType_model_1.VisaType.findById(id);
    if (!result) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Visa type not found");
    }
    return result;
};
const updateVisaTypeIntoDB = async (id, payload) => {
    (0, checkValidID_1.checkValidID)(id);
    try {
        // Check if name is being updated and if visa type already exists
        if (payload.name) {
            const existingVisaType = await visaType_model_1.VisaType.findOne({
                name: payload.name,
                _id: { $ne: id },
            });
            if (existingVisaType) {
                throw new ApiError_1.default(http_status_codes_1.StatusCodes.CONFLICT, "Visa type already exists");
            }
        }
        const result = await visaType_model_1.VisaType.findByIdAndUpdate(id, payload, {
            new: true,
        });
        if (!result) {
            throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Visa type not found");
        }
        return result;
    }
    catch (error) {
        throw error;
    }
};
const deleteVisaTypeFromDB = async (id) => {
    (0, checkValidID_1.checkValidID)(id);
    const result = await visaType_model_1.VisaType.findByIdAndDelete(id);
    if (!result) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Visa type not found");
    }
    return result;
};
const getActiveVisaTypesFromDB = async () => {
    const result = await visaType_model_1.VisaType.find({ isActive: true }).sort({
        name: 1,
    });
    return result;
};
const toggleVisaTypeStatusInDB = async (id, isActive) => {
    (0, checkValidID_1.checkValidID)(id);
    const result = await visaType_model_1.VisaType.findByIdAndUpdate(id, { isActive }, { new: true });
    if (!result) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Visa type not found");
    }
    return result;
};
exports.VisaTypeService = {
    createVisaTypeIntoDB,
    getAllVisaTypesFromDB,
    getSingleVisaTypeFromDB,
    updateVisaTypeIntoDB,
    deleteVisaTypeFromDB,
    getActiveVisaTypesFromDB,
    toggleVisaTypeStatusInDB,
};
//# sourceMappingURL=visaType.service.js.map