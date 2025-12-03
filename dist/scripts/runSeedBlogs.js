"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
// Load environment variables
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, "../../.env") });
// Import and run the seed function
const seedBlogs_1 = require("./seedBlogs");
(0, seedBlogs_1.seedBlogs)()
    .then(() => {
    console.log("\n✅ Blog seeding process completed successfully");
    process.exit(0);
})
    .catch((error) => {
    console.error("\n❌ Blog seeding process failed:", error);
    process.exit(1);
});
//# sourceMappingURL=runSeedBlogs.js.map