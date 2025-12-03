"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Country_1 = __importDefault(require("../../models/Country"));
const visas_model_1 = require("../../models/visas.model");
class CountryService {
    async createCountry(input) {
        const maxOrderCountry = await Country_1.default
            .findOne({})
            .sort({ order: -1 })
            .select("order")
            .lean();
        const nextOrder = maxOrderCountry && typeof maxOrderCountry.order === "number"
            ? maxOrderCountry.order + 1
            : 1;
        const country = new Country_1.default({
            ...input,
            order: nextOrder,
        });
        return await country.save();
    }
    async getCountries(query) {
        const { page = 1, limit = 10, search, isTop } = query;
        const skip = (page - 1) * limit;
        // Build filter object
        const filter = {};
        if (search) {
            filter.name = { $regex: search, $options: "i" };
        }
        // Filter by isTop status
        if (isTop !== undefined && isTop !== null && isTop !== "") {
            // Convert string to boolean if needed
            const isTopBool = typeof isTop === "string" ? isTop === "true" : isTop;
            filter.isTop = isTopBool;
        }
        const [countries, total] = await Promise.all([
            Country_1.default
                .find(filter)
                .sort({ order: 1, createdAt: 1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Country_1.default.countDocuments(filter),
        ]);
        const pages = Math.ceil(total / limit);
        const hasNext = page < pages;
        const hasPrev = page > 1;
        return {
            data: countries,
            pagination: {
                page,
                limit,
                total,
                pages,
                hasNext,
                hasPrev,
                ...(hasNext && { next: page + 1 }),
                ...(hasPrev && { prev: page - 1 }),
            },
        };
    }
    async getCountryById(id) {
        const country = await Country_1.default.findById(id);
        if (!country) {
            throw new Error("Country not found");
        }
        return country;
    }
    async updateCountry(id, input) {
        const country = await Country_1.default.findByIdAndUpdate(id, { ...input }, { new: true, runValidators: true });
        if (!country) {
            throw new Error("Country not found");
        }
        return country;
    }
    async deleteCountry(id) {
        const result = await Country_1.default.findByIdAndDelete(id);
        if (!result) {
            throw new Error("Country not found");
        }
    }
    async getPopularCountries(limit = 10) {
        // Get only Top countries (isTop: true), sorted by name
        return await Country_1.default
            .find({ isTop: true })
            .sort({ order: 1, name: 1 })
            .limit(limit);
    }
    async searchCountries(searchTerm) {
        return await Country_1.default
            .find({
            name: { $regex: searchTerm, $options: "i" },
        })
            .sort({ order: 1, name: 1 });
    }
    async getTopCountries() {
        // Get all countries where isTop is true
        return await Country_1.default
            .find({ isTop: true })
            .sort({ order: 1, name: 1 });
    }
    async getCountriesWithTours() {
        // Get countries that have published tours
        // For now, return all countries - this would need to be implemented based on tour model
        return await Country_1.default.find().sort({ order: 1, name: 1 });
    }
    async getCountriesWithVisas() {
        // Get countries that have active visas
        const countriesWithVisas = await visas_model_1.CountryVisa
            .find({ isActive: true })
            .distinct("countryName");
        // Find countries that match the country names from visas
        return await Country_1.default
            .find({ name: { $in: countriesWithVisas } })
            .sort({ order: 1, name: 1 });
    }
    async reorderCountries(countryIds) {
        const updatePromises = countryIds.map((id, index) => Country_1.default.findByIdAndUpdate(id, { order: index + 1 }, { new: true }));
        const updatedCountries = await Promise.all(updatePromises);
        return updatedCountries.filter(Boolean);
    }
}
exports.default = new CountryService();
//# sourceMappingURL=country.service.js.map