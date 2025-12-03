"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Leadership = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const leadershipSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        maxlength: [120, "Name cannot exceed 120 characters"],
    },
    designation: {
        type: String,
        required: [true, "Designation is required"],
        trim: true,
        maxlength: [150, "Designation cannot exceed 150 characters"],
    },
    quote: {
        type: String,
        required: [true, "Quote is required"],
        trim: true,
        maxlength: [4000, "Quote cannot exceed 4000 characters"],
    },
    image: {
        type: String,
        required: [true, "Image URL is required"],
        trim: true,
    },
    imageAlt: {
        type: String,
        trim: true,
        default: "",
        maxlength: [200, "Image alt text cannot exceed 200 characters"],
    },
    isActive: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});
leadershipSchema.index({ isActive: 1, updatedAt: -1 });
exports.Leadership = mongoose_1.default.models.Leadership ||
    mongoose_1.default.model("Leadership", leadershipSchema);
//# sourceMappingURL=leadership.model.js.map