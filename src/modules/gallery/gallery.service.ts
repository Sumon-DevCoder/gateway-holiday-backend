import { StatusCodes } from "http-status-codes";
import { Category, Image, SubCategory } from "../../models/gallery.model";
import ApiError from "../../utils/ApiError";
import { checkValidID } from "../../utils/checkValidID";
import APIFeatures from "../../utils/pagination";
import { ICategory, IImage, ISubCategory } from "./gallery.interface";

// Category Services
const createCategoryIntoDB = async (payload: {
  name: string;
  image?: string;
  isActive?: boolean;
  order?: number;
}): Promise<ICategory> => {
  // Check if category already exists
  const existingCategory = await Category.findOne({
    name: payload.name,
  });

  if (existingCategory) {
    throw new ApiError(StatusCodes.CONFLICT, "Category already exists");
  }

  // If order is not provided, set it to the max order + 1
  if (payload.order === undefined) {
    const maxOrderCategory = await Category.findOne({})
      .sort({ order: -1 })
      .select("order")
      .lean();
    const nextOrder =
      maxOrderCategory && typeof maxOrderCategory.order === "number"
        ? maxOrderCategory.order + 1
        : 1;
    payload.order = nextOrder;
  }

  const result = await Category.create(payload);

  if (!result) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Failed to create category");
  }

  return result;
};

const getAllCategoriesFromDB = async (query: Record<string, any>) => {
  const apiFeatures = new APIFeatures(Category.find(), query);

  // Search functionality
  apiFeatures.search(["name"]);

  // Filter functionality
  apiFeatures.filter();

  // Get pagination info
  const paginationInfo = await apiFeatures.pagination();

  // Execute query and sort by order
  const result = await apiFeatures.query.sort({ order: 1, createdAt: 1 });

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

const getActiveCategoriesFromDB = async (): Promise<ICategory[]> => {
  const result = await Category.find({ isActive: true }).sort({ order: 1, name: 1 });
  return result;
};

const getSingleCategoryFromDB = async (
  id: string
): Promise<ICategory | null> => {
  checkValidID(id);
  const result = await Category.findById(id);
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Category not found");
  }
  return result;
};

const updateCategoryIntoDB = async (
  id: string,
  payload: { name?: string; image?: string; isActive?: boolean; order?: number }
): Promise<ICategory | null> => {
  checkValidID(id);

  // Check if category name is being updated and if it already exists
  if (payload.name) {
    const existingCategory = await Category.findOne({
      name: payload.name,
      _id: { $ne: id },
    });

    if (existingCategory) {
      throw new ApiError(StatusCodes.CONFLICT, "Category already exists");
    }
  }

  const result = await Category.findByIdAndUpdate(id, payload, {
    new: true,
  });

  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Category not found");
  }

  return result;
};

const deleteCategoryFromDB = async (id: string): Promise<ICategory | null> => {
  checkValidID(id);

  // Check if category exists
  const category = await Category.findById(id);
  if (!category) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Category not found");
  }

  // Get all subcategories for this category
  const subCategories = await SubCategory.find({ categoryId: id });

  // Delete all images in subcategories first
  for (const subCategory of subCategories) {
    await Image.deleteMany({ subCategoryId: subCategory._id });
  }

  // Delete images directly under this category
  await Image.deleteMany({ categoryId: id });

  // Delete all subcategories
  await SubCategory.deleteMany({ categoryId: id });

  // Finally delete the category
  const result = await Category.findByIdAndDelete(id);

  return result;
};

const reorderCategories = async (categoryIds: string[]): Promise<ICategory[]> => {
  const updatePromises = categoryIds.map((id, index) =>
    Category.findByIdAndUpdate(
      id,
      { order: index + 1 },
      { new: true }
    )
  );

  const updatedCategories = await Promise.all(updatePromises);

  return updatedCategories.filter(Boolean) as ICategory[];
};

// SubCategory Services
const createSubCategoryIntoDB = async (payload: {
  categoryId: string;
  name: string;
  image?: string;
  isActive?: boolean;
  order?: number;
}): Promise<ISubCategory> => {
  // Check if category exists
  const category = await Category.findById(payload.categoryId);
  if (!category) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Category not found");
  }

  // Check if subcategory already exists in this category
  const existingSubCategory = await SubCategory.findOne({
    categoryId: payload.categoryId,
    name: payload.name,
  });

  if (existingSubCategory) {
    throw new ApiError(
      StatusCodes.CONFLICT,
      "SubCategory already exists in this category"
    );
  }

  // If order is not provided, set it to the max order + 1 for this category
  if (payload.order === undefined) {
    const maxOrderSubCategory = await SubCategory.findOne({
      categoryId: payload.categoryId,
    })
      .sort({ order: -1 })
      .select("order")
      .lean();
    const nextOrder =
      maxOrderSubCategory && typeof maxOrderSubCategory.order === "number"
        ? maxOrderSubCategory.order + 1
        : 1;
    payload.order = nextOrder;
  }

  const result = await SubCategory.create(payload);

  if (!result) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Failed to create subcategory");
  }

  return result;
};

const getAllSubCategoriesFromDB = async (query: Record<string, any>) => {
  const apiFeatures = new APIFeatures(
    SubCategory.find().populate("categoryId"),
    query
  );

  // Search functionality
  apiFeatures.search(["name"]);

  // Filter functionality
  apiFeatures.filter();

  // Get pagination info
  const paginationInfo = await apiFeatures.pagination();

  // Execute query and sort by order
  const result = await apiFeatures.query.sort({ order: 1, createdAt: 1 });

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

const getSubCategoriesByCategoryFromDB = async (
  categoryId: string
): Promise<ISubCategory[]> => {
  checkValidID(categoryId);
  const result = await SubCategory.find({ categoryId, isActive: true })
    .populate("categoryId")
    .sort({ order: 1, name: 1 });
  return result;
};

const getSingleSubCategoryFromDB = async (
  id: string
): Promise<ISubCategory | null> => {
  checkValidID(id);
  const result = await SubCategory.findById(id).populate("categoryId");
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "SubCategory not found");
  }
  return result;
};

const updateSubCategoryIntoDB = async (
  id: string,
  payload: {
    categoryId?: string;
    name?: string;
    image?: string;
    isActive?: boolean;
    order?: number;
  }
): Promise<ISubCategory | null> => {
  checkValidID(id);

  // Check if category exists (if categoryId is being updated)
  if (payload.categoryId) {
    const category = await Category.findById(payload.categoryId);
    if (!category) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Category not found");
    }
  }

  // Check if subcategory name already exists in the category
  if (payload.name || payload.categoryId) {
    const currentSubCategory = await SubCategory.findById(id);
    const existingSubCategory = await SubCategory.findOne({
      categoryId: payload.categoryId || currentSubCategory?.categoryId,
      name: payload.name || currentSubCategory?.name,
      _id: { $ne: id },
    });

    if (existingSubCategory) {
      throw new ApiError(
        StatusCodes.CONFLICT,
        "SubCategory already exists in this category"
      );
    }
  }

  const result = await SubCategory.findByIdAndUpdate(id, payload, {
    new: true,
  }).populate("categoryId");

  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "SubCategory not found");
  }

  return result;
};

const deleteSubCategoryFromDB = async (
  id: string
): Promise<ISubCategory | null> => {
  checkValidID(id);

  // Check if subcategory exists
  const subCategory = await SubCategory.findById(id);
  if (!subCategory) {
    throw new ApiError(StatusCodes.NOT_FOUND, "SubCategory not found");
  }

  // Delete all images in this subcategory first
  await Image.deleteMany({ subCategoryId: id });

  // Then delete the subcategory
  const result = await SubCategory.findByIdAndDelete(id);

  return result;
};

// Image Services
const createImageIntoDB = async (payload: {
  categoryId?: string;
  subCategoryId?: string;
  url: string;
  altText?: string;
  isActive?: boolean;
}): Promise<IImage> => {
  console.log("=== GALLERY SERVICE DEBUG ===");
  console.log("Payload received:", payload);
  console.log("URL:", payload.url);
  console.log("=============================");

  if (!payload.categoryId && !payload.subCategoryId) {
    throw new ApiError(
      StatusCodes.BAD_REQUEST,
      "Category ID or SubCategory ID is required"
    );
  }

  let categoryId = payload.categoryId;
  let subCategoryId = payload.subCategoryId;

  if (subCategoryId) {
    const subCategory = await SubCategory.findById(subCategoryId);
    if (!subCategory) {
      throw new ApiError(StatusCodes.NOT_FOUND, "SubCategory not found");
    }

    if (categoryId && subCategory.categoryId !== categoryId) {
      throw new ApiError(
        StatusCodes.BAD_REQUEST,
        "SubCategory does not belong to the provided Category"
      );
    }
    categoryId = subCategory.categoryId;
  }

  if (!categoryId) {
    const category = await Category.findById(payload.categoryId);
    if (!category) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Category not found");
    }
    categoryId = category.id;
  }

  const imagePayload = {
    categoryId,
    subCategoryId: subCategoryId ?? undefined,
    url: payload.url,
    altText: payload.altText,
    isActive: payload.isActive ?? true,
  };

  const result = await Image.create(imagePayload);

  if (!result) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Failed to create image");
  }

  return result;
};

const getAllImagesFromDB = async (query: Record<string, any>) => {
  const apiFeatures = new APIFeatures(Image.find(), query);

  // Search functionality
  apiFeatures.search(["altText"]);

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

const getImagesBySubCategoryFromDB = async (
  subCategoryId: string
): Promise<IImage[]> => {
  checkValidID(subCategoryId);
  const result = await Image.find({ subCategoryId, isActive: true }).sort({
    createdAt: -1,
  });
  return result;
};

const getSingleImageFromDB = async (id: string): Promise<IImage | null> => {
  checkValidID(id);
  const result = await Image.findById(id);
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Image not found");
  }
  return result;
};

const updateImageIntoDB = async (
  id: string,
  payload: {
    categoryId?: string;
    subCategoryId?: string;
    url?: string;
    altText?: string;
    isActive?: boolean;
  }
): Promise<IImage | null> => {
  checkValidID(id);

  const updatePayload: {
    categoryId?: string;
    subCategoryId?: string;
    url?: string;
    altText?: string;
    isActive?: boolean;
  } = { ...payload };

  if (payload.subCategoryId) {
    const subCategory = await SubCategory.findById(payload.subCategoryId);
    if (!subCategory) {
      throw new ApiError(StatusCodes.NOT_FOUND, "SubCategory not found");
    }
    updatePayload.categoryId = subCategory.categoryId;
    updatePayload.subCategoryId = payload.subCategoryId;
  } else if (payload.categoryId) {
    const category = await Category.findById(payload.categoryId);
    if (!category) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Category not found");
    }
    updatePayload.categoryId = payload.categoryId;
    updatePayload.subCategoryId = "";
  }

  const result = await Image.findByIdAndUpdate(id, updatePayload, {
    new: true,
  });

  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Image not found");
  }

  return result;
};

const deleteImageFromDB = async (id: string): Promise<IImage | null> => {
  checkValidID(id);
  const result = await Image.findByIdAndDelete(id);
  if (!result) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Image not found");
  }
  return result;
};

const reorderSubCategories = async (subCategoryIds: string[]): Promise<ISubCategory[]> => {
  const updatePromises = subCategoryIds.map((id, index) =>
    SubCategory.findByIdAndUpdate(
      id,
      { order: index + 1 },
      { new: true }
    ).populate("categoryId")
  );

  const updatedSubCategories = await Promise.all(updatePromises);

  return updatedSubCategories.filter(Boolean) as ISubCategory[];
};

export const GalleryService = {
  // Category services
  createCategoryIntoDB,
  getAllCategoriesFromDB,
  getActiveCategoriesFromDB,
  getSingleCategoryFromDB,
  updateCategoryIntoDB,
  deleteCategoryFromDB,
  reorderCategories,

  // SubCategory services
  createSubCategoryIntoDB,
  getAllSubCategoriesFromDB,
  getSubCategoriesByCategoryFromDB,
  getSingleSubCategoryFromDB,
  updateSubCategoryIntoDB,
  deleteSubCategoryFromDB,
  reorderSubCategories,

  // Image services
  createImageIntoDB,
  getAllImagesFromDB,
  getImagesBySubCategoryFromDB,
  getSingleImageFromDB,
  updateImageIntoDB,
  deleteImageFromDB,
};
