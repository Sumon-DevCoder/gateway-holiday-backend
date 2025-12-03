"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const banner_model_1 = require("../../models/banner.model");
const blogs_model_1 = require("../../models/blogs.model");
const booking_model_1 = require("../../models/booking.model");
const contact_model_1 = require("../../models/contact.model");
const customTourQuery_model_1 = require("../../models/customTourQuery.model");
const faq_model_1 = require("../../models/faq.model");
const gallery_model_1 = require("../../models/gallery.model");
const query_model_1 = require("../../models/query.model");
const review_model_1 = __importDefault(require("../../models/review.model"));
const team_model_1 = require("../../models/team.model");
const tour_model_1 = require("../../models/tour.model");
const visas_model_1 = require("../../models/visas.model");
const auth_model_1 = __importDefault(require("../auth/auth.model"));
exports.DashboardService = {
    getDashboardStats: async () => {
        try {
            // Calculate date for "recent" (last 30 days)
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            // Get all counts in parallel for better performance
            const [totalUsers, recentUsers, totalQueries, recentQueries, totalReviews, recentReviews, totalBlogs, recentBlogs, totalTeam, recentTeam, totalContacts, recentContacts, totalVisas, recentVisas, totalGalleryImages, recentGalleryImages, totalBanners, totalTours, recentTours, totalFaqs, activeFaqs, totalCustomTourQueries, recentCustomTourQueries,] = await Promise.all([
                // Users
                auth_model_1.default.countDocuments(),
                auth_model_1.default.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // Queries
                query_model_1.Query.countDocuments(),
                query_model_1.Query.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // Reviews
                review_model_1.default.countDocuments(),
                review_model_1.default.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // Blogs
                blogs_model_1.Blog.countDocuments(),
                blogs_model_1.Blog.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // Team
                team_model_1.Team.countDocuments(),
                team_model_1.Team.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // Contacts
                contact_model_1.Contact.countDocuments(),
                contact_model_1.Contact.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // Visas
                visas_model_1.CountryVisa.countDocuments(),
                visas_model_1.CountryVisa.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // Gallery
                gallery_model_1.Image.countDocuments(),
                gallery_model_1.Image.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // Banners
                banner_model_1.Banner.countDocuments(),
                // Tours
                tour_model_1.Tour.countDocuments(),
                tour_model_1.Tour.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
                // FAQs
                faq_model_1.Faq.countDocuments(),
                faq_model_1.Faq.countDocuments({ isActive: true }),
                // Custom Tour Queries
                customTourQuery_model_1.CustomTourQuery.countDocuments(),
                customTourQuery_model_1.CustomTourQuery.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
            ]);
            return {
                users: {
                    total: totalUsers,
                    recent: recentUsers,
                },
                queries: {
                    total: totalQueries,
                    recent: recentQueries,
                },
                reviews: {
                    total: totalReviews,
                    recent: recentReviews,
                },
                blogs: {
                    total: totalBlogs,
                    recent: recentBlogs,
                },
                team: {
                    total: totalTeam,
                    recent: recentTeam,
                },
                contacts: {
                    total: totalContacts,
                    recent: recentContacts,
                },
                visas: {
                    total: totalVisas,
                    recent: recentVisas,
                },
                gallery: {
                    total: totalGalleryImages,
                    recent: recentGalleryImages,
                },
                banners: {
                    total: totalBanners,
                },
                tours: {
                    total: totalTours,
                    recent: recentTours,
                },
                faqs: {
                    total: totalFaqs,
                    active: activeFaqs,
                },
                customTourQueries: {
                    total: totalCustomTourQueries,
                    recent: recentCustomTourQueries,
                },
            };
        }
        catch (error) {
            throw error;
        }
    },
    getMonthlyRevenueData: async (months = 6) => {
        try {
            // Calculate the date for the specified number of months ago
            const startDate = new Date();
            startDate.setMonth(startDate.getMonth() - months);
            startDate.setDate(1); // Start from the first day of the month
            // Aggregate monthly revenue and bookings data
            const monthlyData = await booking_model_1.Booking.aggregate([
                {
                    $match: {
                        paymentStatus: "paid",
                        createdAt: { $gte: startDate },
                    },
                },
                {
                    $group: {
                        _id: {
                            year: { $year: "$createdAt" },
                            month: { $month: "$createdAt" },
                        },
                        revenue: { $sum: "$bookingFee" },
                        bookings: { $sum: 1 },
                    },
                },
                {
                    $sort: { "_id.year": 1, "_id.month": 1 },
                },
            ]);
            // Month names mapping
            const monthNames = [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
            ];
            // Create a complete array with all months (fill missing months with 0)
            const result = [];
            const currentDate = new Date();
            for (let i = months - 1; i >= 0; i--) {
                const date = new Date();
                date.setMonth(currentDate.getMonth() - i);
                const year = date.getFullYear();
                const month = date.getMonth() + 1; // JavaScript months are 0-indexed
                // Find data for this month
                const monthData = monthlyData.find((d) => d._id.year === year && d._id.month === month);
                result.push({
                    month: monthNames[month - 1],
                    revenue: monthData ? monthData.revenue : 0,
                    bookings: monthData ? monthData.bookings : 0,
                });
            }
            return result;
        }
        catch (error) {
            throw error;
        }
    },
};
//# sourceMappingURL=dashboard.service.js.map