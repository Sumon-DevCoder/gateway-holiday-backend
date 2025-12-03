import { Banner } from "../../models/banner.model";
import { Blog } from "../../models/blogs.model";
import { Booking } from "../../models/booking.model";
import { Contact } from "../../models/contact.model";
import { CustomTourQuery } from "../../models/customTourQuery.model";
import { Faq } from "../../models/faq.model";
import { Image } from "../../models/gallery.model";
import { Query } from "../../models/query.model";
import Review from "../../models/review.model";
import { Team } from "../../models/team.model";
import { Tour } from "../../models/tour.model";
import { CountryVisa } from "../../models/visas.model";
import User from "../auth/auth.model";

export const DashboardService = {
  getDashboardStats: async () => {
    try {
      // Calculate date for "recent" (last 30 days)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      // Get all counts in parallel for better performance
      const [
        totalUsers,
        recentUsers,
        totalQueries,
        recentQueries,
        totalReviews,
        recentReviews,
        totalBlogs,
        recentBlogs,
        totalTeam,
        recentTeam,
        totalContacts,
        recentContacts,
        totalVisas,
        recentVisas,
        totalGalleryImages,
        recentGalleryImages,
        totalBanners,
        totalTours,
        recentTours,
        totalFaqs,
        activeFaqs,
        totalCustomTourQueries,
        recentCustomTourQueries,
      ] = await Promise.all([
        // Users
        User.countDocuments(),
        User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // Queries
        Query.countDocuments(),
        Query.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // Reviews
        Review.countDocuments(),
        Review.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // Blogs
        Blog.countDocuments(),
        Blog.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // Team
        Team.countDocuments(),
        Team.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // Contacts
        Contact.countDocuments(),
        Contact.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // Visas
        CountryVisa.countDocuments(),
        CountryVisa.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // Gallery
        Image.countDocuments(),
        Image.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // Banners
        Banner.countDocuments(),

        // Tours
        Tour.countDocuments(),
        Tour.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),

        // FAQs
        Faq.countDocuments(),
        Faq.countDocuments({ isActive: true }),

        // Custom Tour Queries
        CustomTourQuery.countDocuments(),
        CustomTourQuery.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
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
    } catch (error) {
      throw error;
    }
  },

  getMonthlyRevenueData: async (months: number = 6) => {
    try {
      // Calculate the date for the specified number of months ago
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - months);
      startDate.setDate(1); // Start from the first day of the month

      // Aggregate monthly revenue and bookings data
      const monthlyData = await Booking.aggregate([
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
        const monthData = monthlyData.find(
          (d) => d._id.year === year && d._id.month === month
        );

        result.push({
          month: monthNames[month - 1],
          revenue: monthData ? monthData.revenue : 0,
          bookings: monthData ? monthData.bookings : 0,
        });
      }

      return result;
    } catch (error) {
      throw error;
    }
  },
};
