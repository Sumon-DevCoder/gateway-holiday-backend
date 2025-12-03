"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisaTypeController = void 0;
const http_status_codes_1 = require("http-status-codes");
const ApiError_1 = __importDefault(require("../../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const visaType_service_1 = require("./visaType.service");
const createVisaType = (0, catchAsync_1.default)(async (req, res) => {
    const result = await visaType_service_1.VisaTypeService.createVisaTypeIntoDB(req.body);
    res.status(http_status_codes_1.StatusCodes.CREATED).json({
        success: true,
        statusCode: http_status_codes_1.StatusCodes.CREATED,
        message: "Visa type created successfully",
        data: result,
    });
});
const getAllVisaTypes = (0, catchAsync_1.default)(async (req, res) => {
    const result = await visaType_service_1.VisaTypeService.getAllVisaTypesFromDB(req.query);
    res.status(http_status_codes_1.StatusCodes.OK).json({
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Visa types retrieved successfully",
        data: result.data,
        pagination: result.pagination,
    });
});
const getSingleVisaType = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Visa type ID is required");
    }
    const result = await visaType_service_1.VisaTypeService.getSingleVisaTypeFromDB(id);
    res.status(http_status_codes_1.StatusCodes.OK).json({
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Visa type retrieved successfully",
        data: result,
    });
});
const updateVisaType = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Visa type ID is required");
    }
    const result = await visaType_service_1.VisaTypeService.updateVisaTypeIntoDB(id, req.body);
    res.status(http_status_codes_1.StatusCodes.OK).json({
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Visa type updated successfully",
        data: result,
    });
});
const deleteVisaType = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Visa type ID is required");
    }
    const result = await visaType_service_1.VisaTypeService.deleteVisaTypeFromDB(id);
    res.status(http_status_codes_1.StatusCodes.OK).json({
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Visa type deleted successfully",
        data: result,
    });
});
const getActiveVisaTypes = (0, catchAsync_1.default)(async (req, res) => {
    const result = await visaType_service_1.VisaTypeService.getActiveVisaTypesFromDB();
    res.status(http_status_codes_1.StatusCodes.OK).json({
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Active visa types retrieved successfully",
        data: result,
    });
});
const toggleVisaTypeStatus = (0, catchAsync_1.default)(async (req, res) => {
    const { id } = req.params;
    const { isActive } = req.body;
    if (!id) {
        throw new ApiError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Visa type ID is required");
    }
    const result = await visaType_service_1.VisaTypeService.toggleVisaTypeStatusInDB(id, isActive);
    res.status(http_status_codes_1.StatusCodes.OK).json({
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: `Visa type ${isActive ? "activated" : "deactivated"} successfully`,
        data: result,
    });
});
exports.VisaTypeController = {
    createVisaType,
    getAllVisaTypes,
    getSingleVisaType,
    updateVisaType,
    deleteVisaType,
    getActiveVisaTypes,
    toggleVisaTypeStatus,
};
//# sourceMappingURL=visaType.controller.js.map