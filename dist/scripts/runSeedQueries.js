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
const seedQueries_1 = require("./seedQueries");
(0, seedQueries_1.seedQueries)()
    .then(() => {
    console.log("\n✅ Query seeding process completed successfully");
    process.exit(0);
})
    .catch((error) => {
    console.error("\n❌ Query seeding process failed:", error);
    process.exit(1);
});
//# sourceMappingURL=runSeedQueries.js.map