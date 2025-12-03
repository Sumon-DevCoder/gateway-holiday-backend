"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedVisaTypes = void 0;
const db_1 = __importDefault(require("../config/db"));
const visaType_model_1 = require("../models/visaType.model");
const defaultVisaTypes = [
    { name: "tourist visa", isActive: true },
    { name: "sticker visa", isActive: true },
    { name: "e-visa", isActive: true },
];
const seedVisaTypes = async () => {
    try {
        console.log("Starting visa types seeding...");
        // Connect to database
        const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/gateway-holidays";
        await (0, db_1.default)(mongoURI);
        console.log("Connected to database");
        // Check if visa types already exist
        const existingTypes = await visaType_model_1.VisaType.find({});
        if (existingTypes.length > 0) {
            console.log("Visa types already exist. Skipping seeding.");
            return;
        }
        // Insert default visa types
        const result = await visaType_model_1.VisaType.insertMany(defaultVisaTypes);
        console.log(`Successfully seeded ${result.length} visa types:`, result.map((r) => r.name));
    }
    catch (error) {
        console.error("Error seeding visa types:", error);
        throw error;
    }
};
exports.seedVisaTypes = seedVisaTypes;
// If this file is run directly
if (require.main === module) {
    (0, exports.seedVisaTypes)()
        .then(() => {
        console.log("Visa types seeding completed successfully");
        process.exit(0);
    })
        .catch((error) => {
        console.error("Visa types seeding failed:", error);
        process.exit(1);
    });
}
//# sourceMappingURL=seedVisaTypes.js.map