"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedQueries = void 0;
const db_1 = __importDefault(require("../config/db"));
const query_model_1 = require("../models/query.model");
const sampleQueries = [
    // Hajj & Umrah Queries
    {
        formType: "hajj_umrah",
        name: "Ahmed Hassan",
        email: "ahmed.hassan@email.com",
        contactNumber: "+880171234567",
        startingDate: new Date("2025-12-15"),
        returnDate: new Date("2025-12-30"),
        airlineTicketCategory: "economy",
        nightsStayMakkah: 7,
        nightsStayMadinah: 5,
        maleAdults: 2,
        femaleAdults: 2,
        childs: 1,
        accommodationType: "4_star",
        foodsIncluded: true,
        guideRequired: true,
        privateTransportation: false,
        specialRequirements: "Need wheelchair assistance for elderly parent",
        status: "pending",
    },
    {
        formType: "hajj_umrah",
        name: "Fatima Rahman",
        email: "fatima.rahman@email.com",
        contactNumber: "+880181234567",
        startingDate: new Date("2026-01-10"),
        returnDate: new Date("2026-01-25"),
        airlineTicketCategory: "business",
        nightsStayMakkah: 10,
        nightsStayMadinah: 7,
        maleAdults: 1,
        femaleAdults: 1,
        childs: 0,
        accommodationType: "5_star",
        foodsIncluded: true,
        guideRequired: true,
        privateTransportation: true,
        specialRequirements: "Prefer hotel near Haram",
        status: "reviewed",
    },
    {
        formType: "hajj_umrah",
        name: "Mohammad Ali",
        email: "mohammad.ali@email.com",
        contactNumber: "+880191234567",
        startingDate: new Date("2025-11-20"),
        returnDate: new Date("2025-12-05"),
        airlineTicketCategory: "economy",
        nightsStayMakkah: 8,
        nightsStayMadinah: 6,
        maleAdults: 3,
        femaleAdults: 3,
        childs: 2,
        accommodationType: "3_star",
        foodsIncluded: true,
        guideRequired: false,
        privateTransportation: false,
        specialRequirements: "",
        status: "contacted",
    },
    {
        formType: "hajj_umrah",
        name: "Khadija Ahmed",
        email: "khadija.ahmed@email.com",
        contactNumber: "+880161234567",
        startingDate: new Date("2025-12-01"),
        returnDate: new Date("2025-12-14"),
        airlineTicketCategory: "economy",
        nightsStayMakkah: 6,
        nightsStayMadinah: 5,
        maleAdults: 4,
        femaleAdults: 4,
        childs: 0,
        accommodationType: "4_star",
        foodsIncluded: true,
        guideRequired: true,
        privateTransportation: true,
        specialRequirements: "Group of friends traveling together",
        status: "pending",
    },
    {
        formType: "hajj_umrah",
        name: "Ibrahim Khan",
        email: "ibrahim.khan@email.com",
        contactNumber: "+880151234567",
        startingDate: new Date("2026-02-15"),
        returnDate: new Date("2026-03-01"),
        airlineTicketCategory: "first_class",
        nightsStayMakkah: 12,
        nightsStayMadinah: 8,
        maleAdults: 2,
        femaleAdults: 2,
        childs: 3,
        accommodationType: "5_star",
        foodsIncluded: true,
        guideRequired: true,
        privateTransportation: true,
        specialRequirements: "VIP treatment requested, need privacy",
        status: "closed",
    },
    // Package Tour Queries
    {
        formType: "package_tour",
        name: "Rafiq Hossain",
        email: "rafiq.hossain@email.com",
        contactNumber: "+880141234567",
        startingDate: new Date("2025-12-20"),
        returnDate: new Date("2026-01-05"),
        airlineTicketCategory: "economy",
        visitingCountry: "Thailand",
        visitingCities: "Bangkok, Phuket, Pattaya",
        persons: 4,
        needsVisa: true,
        specialRequirements: "Family vacation with kids, need family-friendly activities",
        status: "pending",
    },
    {
        formType: "package_tour",
        name: "Nazia Sultana",
        email: "nazia.sultana@email.com",
        contactNumber: "+880131234567",
        startingDate: new Date("2025-11-15"),
        returnDate: new Date("2025-11-25"),
        airlineTicketCategory: "business",
        visitingCountry: "Malaysia",
        visitingCities: "Kuala Lumpur, Penang, Langkawi",
        persons: 2,
        needsVisa: false,
        specialRequirements: "Honeymoon package, romantic settings preferred",
        status: "reviewed",
    },
    {
        formType: "package_tour",
        name: "Kamal Uddin",
        email: "kamal.uddin@email.com",
        contactNumber: "+880121234567",
        startingDate: new Date("2026-03-10"),
        returnDate: new Date("2026-03-20"),
        airlineTicketCategory: "economy",
        visitingCountry: "Turkey",
        visitingCities: "Istanbul, Cappadocia, Antalya",
        persons: 6,
        needsVisa: true,
        specialRequirements: "Historical sites tour, need English-speaking guide",
        status: "contacted",
    },
    {
        formType: "package_tour",
        name: "Sumaiya Akter",
        email: "sumaiya.akter@email.com",
        contactNumber: "+880111234567",
        startingDate: new Date("2025-12-25"),
        returnDate: new Date("2026-01-03"),
        airlineTicketCategory: "economy",
        visitingCountry: "Singapore",
        visitingCities: "Singapore, Sentosa Island",
        persons: 3,
        needsVisa: true,
        specialRequirements: "Universal Studios visit is must, shopping tour included",
        status: "pending",
    },
    {
        formType: "package_tour",
        name: "Tarek Rahman",
        email: "tarek.rahman@email.com",
        contactNumber: "+880101234567",
        startingDate: new Date("2026-02-01"),
        returnDate: new Date("2026-02-15"),
        airlineTicketCategory: "business",
        visitingCountry: "United Arab Emirates",
        visitingCities: "Dubai, Abu Dhabi",
        persons: 5,
        needsVisa: true,
        specialRequirements: "Desert safari, Burj Khalifa visit, luxury hotels",
        status: "closed",
    },
    {
        formType: "package_tour",
        name: "Sabrina Begum",
        email: "sabrina.begum@email.com",
        contactNumber: "+880199234567",
        startingDate: new Date("2025-11-28"),
        returnDate: new Date("2025-12-08"),
        airlineTicketCategory: "economy",
        visitingCountry: "Nepal",
        visitingCities: "Kathmandu, Pokhara, Lumbini",
        persons: 8,
        needsVisa: false,
        specialRequirements: "Religious and cultural tour, vegetarian food required",
        status: "reviewed",
    },
    // Group Ticket Queries
    {
        formType: "group_ticket",
        name: "Hanif Corporation",
        email: "booking@hanifcorp.com",
        contactNumber: "+880188234567",
        startingDate: new Date("2025-12-10"),
        returnDate: new Date("2025-12-17"),
        airlineTicketCategory: "economy",
        totalPassengers: 25,
        specialRequirements: "Corporate team outing to Cox's Bazar, need group discount",
        status: "pending",
    },
    {
        formType: "group_ticket",
        name: "Dhaka University Alumni",
        email: "alumni@du.ac.bd",
        contactNumber: "+880177234567",
        startingDate: new Date("2025-11-22"),
        returnDate: new Date("2025-11-24"),
        airlineTicketCategory: "economy",
        totalPassengers: 35,
        specialRequirements: "Alumni reunion trip, flexible dates",
        status: "reviewed",
    },
    {
        formType: "group_ticket",
        name: "Green Valley School",
        email: "info@greenvalley.edu.bd",
        contactNumber: "+880166234567",
        startingDate: new Date("2025-12-15"),
        returnDate: new Date("2025-12-18"),
        airlineTicketCategory: "economy",
        totalPassengers: 50,
        specialRequirements: "Educational tour for students, need seat allocation together",
        status: "contacted",
    },
    {
        formType: "group_ticket",
        name: "Sports Club Dhaka",
        email: "sports@clubdhaka.com",
        contactNumber: "+880155234567",
        startingDate: new Date("2026-01-05"),
        returnDate: new Date("2026-01-12"),
        airlineTicketCategory: "economy",
        totalPassengers: 20,
        specialRequirements: "Sports equipment as extra baggage, need assistance",
        status: "pending",
    },
    {
        formType: "group_ticket",
        name: "Wedding Party - Rahim & Sadia",
        email: "rahim.wedding@email.com",
        contactNumber: "+880144234567",
        startingDate: new Date("2025-12-28"),
        returnDate: new Date("2026-01-02"),
        airlineTicketCategory: "business",
        totalPassengers: 15,
        specialRequirements: "Wedding party going to Maldives, premium service needed",
        status: "closed",
    },
    {
        formType: "group_ticket",
        name: "Medical Mission Team",
        email: "mission@health.org.bd",
        contactNumber: "+880133234567",
        startingDate: new Date("2025-11-18"),
        returnDate: new Date("2025-11-25"),
        airlineTicketCategory: "economy",
        totalPassengers: 30,
        specialRequirements: "Medical equipment in luggage, priority boarding requested",
        status: "reviewed",
    },
];
const seedQueries = async () => {
    try {
        console.log("Starting queries seeding...");
        // Connect to database
        const mongoURI = process.env.MONGODB_URI ||
            "mongodb+srv://sumondevcoder_db_user:Jqr3G7gvG2RolS4S@cluster0.6zmmsad.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
        await (0, db_1.default)(mongoURI);
        console.log("Connected to database");
        // Check if queries already exist
        const existingQueries = await query_model_1.Query.find({});
        if (existingQueries.length > 0) {
            console.log(`Found ${existingQueries.length} existing queries. Do you want to add more? (Continuing...)`);
        }
        // Insert sample queries
        const result = await query_model_1.Query.insertMany(sampleQueries);
        console.log(`Successfully seeded ${result.length} queries:`);
        console.log(`- Hajj & Umrah queries: ${result.filter((r) => r.formType === "hajj_umrah").length}`);
        console.log(`- Package Tour queries: ${result.filter((r) => r.formType === "package_tour").length}`);
        console.log(`- Group Ticket queries: ${result.filter((r) => r.formType === "group_ticket").length}`);
        console.log(`\nStatus breakdown:`);
        console.log(`- Pending: ${result.filter((r) => r.status === "pending").length}`);
        console.log(`- Reviewed: ${result.filter((r) => r.status === "reviewed").length}`);
        console.log(`- Contacted: ${result.filter((r) => r.status === "contacted").length}`);
        console.log(`- Closed: ${result.filter((r) => r.status === "closed").length}`);
    }
    catch (error) {
        console.error("Error seeding queries:", error);
        throw error;
    }
};
exports.seedQueries = seedQueries;
// If this file is run directly
if (require.main === module) {
    (0, exports.seedQueries)()
        .then(() => {
        console.log("\n✅ Queries seeding completed successfully");
        process.exit(0);
    })
        .catch((error) => {
        console.error("\n❌ Queries seeding failed:", error);
        process.exit(1);
    });
}
//# sourceMappingURL=seedQueries.js.map