"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const db_1 = __importDefault(require("../config/db"));
const query_model_1 = require("../models/query.model");
const seedQueries_1 = require("./seedQueries");
// Load environment variables
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, "../../.env") });
const clearAndSeed = async () => {
    try {
        console.log("Starting clear and seed process...");
        // Connect to database
        const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/gateway-holidays";
        await (0, db_1.default)(mongoURI);
        console.log("Connected to database");
        // Clear existing queries
        console.log("\n🗑️  Clearing existing queries...");
        const deleteResult = await query_model_1.Query.deleteMany({});
        console.log(`✅ Deleted ${deleteResult.deletedCount} existing queries`);
        // Seed new queries
        console.log("\n🌱 Seeding new queries...");
        await (0, seedQueries_1.seedQueries)();
        console.log("\n✅ Clear and seed process completed successfully!");
    }
    catch (error) {
        console.error("\n❌ Clear and seed process failed:", error);
        throw error;
    }
};
// If this file is run directly
if (require.main === module) {
    clearAndSeed()
        .then(() => {
        process.exit(0);
    })
        .catch((error) => {
        console.error(error);
        process.exit(1);
    });
}
exports.default = clearAndSeed;
//# sourceMappingURL=clearAndSeedQueries.js.map