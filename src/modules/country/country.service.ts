import Country, { ICountry } from "../../models/Country";
import { CountryVisa } from "../../models/visas.model";
import { PaginationResult } from "../../utils/pagination";

interface CreateCountryInput {
  name: string;
  imageUrl: string;
  isTop?: boolean;
}

interface UpdateCountryInput extends Partial<CreateCountryInput> {}

interface GetCountriesQuery {
  page?: number;
  limit?: number;
  search?: string;
  isTop?: string | boolean;
}

class CountryService {
  async createCountry(input: CreateCountryInput): Promise<ICountry> {
    const maxOrderCountry = await (Country as any)
      .findOne({})
      .sort({ order: -1 })
      .select("order")
      .lean();
    const nextOrder =
      maxOrderCountry && typeof maxOrderCountry.order === "number"
        ? maxOrderCountry.order + 1
        : 1;

    const country = new Country({
      ...input,
      order: nextOrder,
    });
    return await country.save();
  }

  async getCountries(
    query: GetCountriesQuery
  ): Promise<PaginationResult<ICountry>> {
    const { page = 1, limit = 10, search, isTop } = query;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter: any = {};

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
      (Country as any)
        .find(filter)
        .sort({ order: 1, createdAt: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      (Country as any).countDocuments(filter),
    ]);

    const pages = Math.ceil(total / limit);
    const hasNext = page < pages;
    const hasPrev = page > 1;

    return {
      data: countries as ICountry[],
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

  async getCountryById(id: string): Promise<ICountry> {
    const country = await (Country as any).findById(id);
    if (!country) {
      throw new Error("Country not found");
    }
    return country;
  }

  async updateCountry(
    id: string,
    input: UpdateCountryInput
  ): Promise<ICountry> {
    const country = await (Country as any).findByIdAndUpdate(
      id,
      { ...input },
      { new: true, runValidators: true }
    );

    if (!country) {
      throw new Error("Country not found");
    }

    return country;
  }

  async deleteCountry(id: string): Promise<void> {
    const result = await (Country as any).findByIdAndDelete(id);
    if (!result) {
      throw new Error("Country not found");
    }
  }

  async getPopularCountries(limit: number = 10): Promise<ICountry[]> {
    // Get only Top countries (isTop: true), sorted by name
    return await (Country as any)
      .find({ isTop: true })
      .sort({ order: 1, name: 1 })
      .limit(limit);
  }

  async searchCountries(searchTerm: string): Promise<ICountry[]> {
    return await (Country as any)
      .find({
        name: { $regex: searchTerm, $options: "i" },
      })
      .sort({ order: 1, name: 1 });
  }

  async getTopCountries(): Promise<ICountry[]> {
    // Get all countries where isTop is true
    return await (Country as any)
      .find({ isTop: true })
      .sort({ order: 1, name: 1 });
  }

  async getCountriesWithTours(): Promise<ICountry[]> {
    // Get countries that have published tours
    // For now, return all countries - this would need to be implemented based on tour model
    return await (Country as any).find().sort({ order: 1, name: 1 });
  }

  async getCountriesWithVisas(): Promise<ICountry[]> {
    // Get countries that have active visas
    const countriesWithVisas = await (CountryVisa as any)
      .find({ isActive: true })
      .distinct("countryName");

    // Find countries that match the country names from visas
    return await (Country as any)
      .find({ name: { $in: countriesWithVisas } })
      .sort({ order: 1, name: 1 });
  }

  async reorderCountries(countryIds: string[]): Promise<ICountry[]> {
    const updatePromises = countryIds.map((id, index) =>
      (Country as any).findByIdAndUpdate(
        id,
        { order: index + 1 },
        { new: true }
      )
    );

    const updatedCountries = await Promise.all(updatePromises);

    return updatedCountries.filter(Boolean) as ICountry[];
  }
}

export default new CountryService();
