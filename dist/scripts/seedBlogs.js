"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedBlogs = void 0;
const db_1 = __importDefault(require("../config/db"));
const blogs_model_1 = require("../models/blogs.model");
const category_model_1 = require("../models/category.model");
const mongoose_1 = __importDefault(require("mongoose"));
const sampleBlogs = [
    {
        title: "Top 10 Destinations for Hajj and Umrah Pilgrims",
        categoryName: "Travel",
        coverImage: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=800",
        images: [
            "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=800",
            "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800",
        ],
        content: `
      <h2>Introduction</h2>
      <p>Planning your Hajj or Umrah pilgrimage is a spiritual journey that requires careful preparation. In this comprehensive guide, we'll explore the top destinations that every pilgrim should consider visiting.</p>
      
      <h3>Makkah - The Holiest City</h3>
      <p>Makkah is the birthplace of Prophet Muhammad (PBUH) and home to the Kaaba, the most sacred site in Islam. Millions of Muslims visit Makkah each year to perform Hajj and Umrah.</p>
      
      <h3>Madinah - The City of the Prophet</h3>
      <p>Madinah holds special significance as the city where Prophet Muhammad (PBUH) migrated and established the first Islamic state. The Prophet's Mosque (Masjid al-Nabawi) is a must-visit destination.</p>
      
      <h3>Key Tips for Pilgrims</h3>
      <ul>
        <li>Book accommodations well in advance</li>
        <li>Prepare all necessary documents</li>
        <li>Learn about the rituals before traveling</li>
        <li>Pack appropriate clothing for the climate</li>
      </ul>
      
      <p>May your journey be blessed and accepted by Allah.</p>
    `,
        tags: ["Hajj", "Umrah", "Pilgrimage", "Travel", "Islamic"],
        readTime: "8 min read",
        status: "published",
    },
    {
        title: "Complete Guide to Visa Requirements for International Travel",
        categoryName: "Visa",
        coverImage: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
        images: [
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
        ],
        content: `
      <h2>Understanding Visa Requirements</h2>
      <p>Traveling internationally requires proper documentation, and understanding visa requirements is crucial for a smooth journey.</p>
      
      <h3>Types of Visas</h3>
      <p>There are several types of visas depending on your travel purpose:</p>
      <ul>
        <li><strong>Tourist Visa:</strong> For leisure travel and sightseeing</li>
        <li><strong>Business Visa:</strong> For business meetings and conferences</li>
        <li><strong>Transit Visa:</strong> For short layovers in a country</li>
        <li><strong>Student Visa:</strong> For educational purposes</li>
      </ul>
      
      <h3>Common Requirements</h3>
      <p>Most visa applications require:</p>
      <ul>
        <li>Valid passport with at least 6 months validity</li>
        <li>Completed visa application form</li>
        <li>Passport-sized photographs</li>
        <li>Proof of accommodation</li>
        <li>Travel itinerary</li>
        <li>Financial proof</li>
      </ul>
      
      <h3>Processing Times</h3>
      <p>Visa processing times vary by country and visa type. It's recommended to apply at least 4-6 weeks before your planned travel date.</p>
    `,
        tags: ["Visa", "Travel", "Documentation", "International"],
        readTime: "6 min read",
        status: "published",
    },
    {
        title: "Best Time to Visit Popular Tourist Destinations",
        categoryName: "Travel",
        coverImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
        images: [
            "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        ],
        content: `
      <h2>Planning Your Perfect Trip</h2>
      <p>Timing is everything when it comes to travel. Choosing the right season can make or break your vacation experience.</p>
      
      <h3>Thailand</h3>
      <p>The best time to visit Thailand is during the cool and dry season from November to February. The weather is pleasant, and you can enjoy all outdoor activities comfortably.</p>
      
      <h3>Malaysia</h3>
      <p>Malaysia enjoys a tropical climate year-round, but the best time to visit is during the dry season from December to March. This period offers the best weather for beach activities and sightseeing.</p>
      
      <h3>Turkey</h3>
      <p>Spring (April to May) and autumn (September to November) are ideal times to visit Turkey. The weather is mild, and tourist crowds are smaller compared to the peak summer season.</p>
      
      <h3>United Arab Emirates</h3>
      <p>Visit UAE during the winter months (November to March) when temperatures are comfortable for outdoor activities. Summer months can be extremely hot.</p>
      
      <h3>Tips for Off-Season Travel</h3>
      <ul>
        <li>Lower prices on flights and accommodations</li>
        <li>Fewer crowds at popular attractions</li>
        <li>More authentic local experiences</li>
        <li>Check weather conditions before booking</li>
      </ul>
    `,
        tags: ["Travel", "Destinations", "Planning", "Tourism"],
        readTime: "7 min read",
        status: "published",
    },
    {
        title: "Group Travel: Making the Most of Your Group Booking",
        categoryName: "Travel",
        coverImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
        images: [
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
        ],
        content: `
      <h2>Benefits of Group Travel</h2>
      <p>Traveling in a group offers numerous advantages, from cost savings to shared experiences. Here's how to make the most of your group booking.</p>
      
      <h3>Cost Advantages</h3>
      <p>Group bookings often come with significant discounts:</p>
      <ul>
        <li>Reduced airfare rates for groups of 10+ passengers</li>
        <li>Bulk accommodation discounts</li>
        <li>Group meal packages</li>
        <li>Discounted tour packages</li>
      </ul>
      
      <h3>Planning Tips</h3>
      <p>To ensure a smooth group travel experience:</p>
      <ul>
        <li>Plan well in advance (at least 3-6 months)</li>
        <li>Designate a group leader or coordinator</li>
        <li>Collect all passport information early</li>
        <li>Set a clear budget and payment schedule</li>
        <li>Create a group itinerary with flexibility</li>
      </ul>
      
      <h3>Group Size Considerations</h3>
      <p>Different group sizes qualify for different benefits:</p>
      <ul>
        <li><strong>Small Groups (10-15):</strong> Basic group discounts</li>
        <li><strong>Medium Groups (16-30):</strong> Enhanced discounts and dedicated support</li>
        <li><strong>Large Groups (31+):</strong> Maximum discounts and custom packages</li>
      </ul>
      
      <h3>Common Challenges and Solutions</h3>
      <p>Group travel can present challenges, but with proper planning, they're easily manageable:</p>
      <ul>
        <li><strong>Coordination:</strong> Use group communication apps</li>
        <li><strong>Preferences:</strong> Create flexible itineraries</li>
        <li><strong>Payments:</strong> Set clear payment deadlines</li>
        <li><strong>Documentation:</strong> Keep all documents organized</li>
      </ul>
    `,
        tags: ["Group Travel", "Booking", "Travel Tips", "Planning"],
        readTime: "5 min read",
        status: "published",
    },
    {
        title: "Essential Packing List for International Travel",
        categoryName: "Travel Tips",
        coverImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        ],
        content: `
      <h2>Packing Smart for Your Journey</h2>
      <p>Proper packing can make your travel experience much more comfortable. Here's a comprehensive guide to what you should pack for international travel.</p>
      
      <h3>Essential Documents</h3>
      <ul>
        <li>Valid passport (check expiration date)</li>
        <li>Visa documents</li>
        <li>Travel insurance</li>
        <li>Flight tickets and hotel confirmations</li>
        <li>Emergency contact information</li>
        <li>Copies of important documents (keep separately)</li>
      </ul>
      
      <h3>Clothing Essentials</h3>
      <p>Pack according to your destination's climate:</p>
      <ul>
        <li>Weather-appropriate clothing</li>
        <li>Comfortable walking shoes</li>
        <li>Formal attire if needed</li>
        <li>Modest clothing for religious sites</li>
        <li>Layers for varying temperatures</li>
      </ul>
      
      <h3>Health and Hygiene</h3>
      <ul>
        <li>Prescription medications (with doctor's note)</li>
        <li>Basic first aid kit</li>
        <li>Personal hygiene products</li>
        <li>Sunscreen and insect repellent</li>
        <li>Hand sanitizer</li>
      </ul>
      
      <h3>Electronics</h3>
      <ul>
        <li>Phone and charger</li>
        <li>Universal adapter</li>
        <li>Power bank</li>
        <li>Camera (if desired)</li>
        <li>Earphones</li>
      </ul>
      
      <h3>Packing Tips</h3>
      <ul>
        <li>Roll clothes instead of folding to save space</li>
        <li>Use packing cubes for organization</li>
        <li>Pack heavier items at the bottom</li>
        <li>Leave some space for souvenirs</li>
        <li>Check airline baggage restrictions</li>
      </ul>
    `,
        tags: ["Packing", "Travel Tips", "Preparation", "International Travel"],
        readTime: "6 min read",
        status: "published",
    },
    {
        title: "Understanding Travel Insurance: What You Need to Know",
        categoryName: "Travel Tips",
        coverImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
        images: [
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
        ],
        content: `
      <h2>Why Travel Insurance Matters</h2>
      <p>Travel insurance is an essential part of trip planning that protects you from unexpected situations. Understanding your coverage can save you from significant financial losses.</p>
      
      <h3>Types of Coverage</h3>
      <p>Most travel insurance policies include:</p>
      <ul>
        <li><strong>Trip Cancellation:</strong> Reimbursement if you need to cancel</li>
        <li><strong>Medical Coverage:</strong> Emergency medical expenses abroad</li>
        <li><strong>Baggage Loss:</strong> Protection for lost or stolen luggage</li>
        <li><strong>Flight Delays:</strong> Compensation for delayed flights</li>
        <li><strong>Emergency Evacuation:</strong> Medical evacuation if needed</li>
      </ul>
      
      <h3>What to Look For</h3>
      <p>When choosing travel insurance:</p>
      <ul>
        <li>Check coverage limits</li>
        <li>Understand exclusions</li>
        <li>Verify pre-existing condition coverage</li>
        <li>Check claim procedures</li>
        <li>Compare multiple providers</li>
      </ul>
      
      <h3>Common Exclusions</h3>
      <p>Be aware of what's typically not covered:</p>
      <ul>
        <li>Pre-existing medical conditions (unless declared)</li>
        <li>Extreme sports activities</li>
        <li>Alcohol or drug-related incidents</li>
        <li>War or terrorism (varies by policy)</li>
        <li>Travel to high-risk destinations</li>
      </ul>
      
      <h3>Tips for Claims</h3>
      <ul>
        <li>Keep all receipts and documentation</li>
        <li>Report incidents immediately</li>
        <li>Follow the claims process carefully</li>
        <li>Understand your policy terms</li>
      </ul>
    `,
        tags: ["Travel Insurance", "Travel Tips", "Safety", "Planning"],
        readTime: "5 min read",
        status: "published",
    },
    {
        title: "Cultural Etiquette: Respecting Local Customs Abroad",
        categoryName: "Travel Tips",
        coverImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
        images: [
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
        ],
        content: `
      <h2>Being a Respectful Traveler</h2>
      <p>Understanding and respecting local customs is crucial for a positive travel experience. Here's how to navigate cultural differences respectfully.</p>
      
      <h3>Research Before You Go</h3>
      <p>Before traveling to a new destination:</p>
      <ul>
        <li>Learn about local customs and traditions</li>
        <li>Understand dress codes for religious sites</li>
        <li>Research appropriate behavior in public</li>
        <li>Learn basic phrases in the local language</li>
        <li>Understand tipping customs</li>
      </ul>
      
      <h3>Dress Appropriately</h3>
      <p>Dressing respectfully shows respect for local culture:</p>
      <ul>
        <li>Cover shoulders and knees in conservative countries</li>
        <li>Remove shoes when entering homes or temples</li>
        <li>Wear modest clothing at religious sites</li>
        <li>Follow local dress codes</li>
      </ul>
      
      <h3>Behavioral Guidelines</h3>
      <ul>
        <li>Respect religious practices and prayer times</li>
        <li>Ask permission before taking photos</li>
        <li>Use appropriate gestures and body language</li>
        <li>Respect local dining customs</li>
        <li>Be mindful of public displays of affection</li>
      </ul>
      
      <h3>Communication Tips</h3>
      <ul>
        <li>Learn basic greetings</li>
        <li>Speak slowly and clearly</li>
        <li>Use respectful forms of address</li>
        <li>Be patient with language barriers</li>
        <li>Show appreciation for local hospitality</li>
      </ul>
      
      <h3>Common Mistakes to Avoid</h3>
      <ul>
        <li>Assuming your culture's norms apply everywhere</li>
        <li>Being loud or disruptive</li>
        <li>Disrespecting religious symbols</li>
        <li>Bargaining inappropriately</li>
        <li>Ignoring local laws and regulations</li>
      </ul>
    `,
        tags: ["Culture", "Etiquette", "Travel Tips", "Respect"],
        readTime: "7 min read",
        status: "published",
    },
    {
        title: "Budget Travel: How to Save Money on Your Next Trip",
        categoryName: "Travel Tips",
        coverImage: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
        images: [
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
        ],
        content: `
      <h2>Travel Smart, Spend Less</h2>
      <p>Traveling doesn't have to break the bank. With smart planning and these budget-friendly tips, you can explore the world without overspending.</p>
      
      <h3>Flight Savings</h3>
      <ul>
        <li>Book flights 6-8 weeks in advance</li>
        <li>Be flexible with travel dates</li>
        <li>Use flight comparison websites</li>
        <li>Consider alternative airports</li>
        <li>Sign up for airline newsletters for deals</li>
        <li>Travel during off-peak seasons</li>
      </ul>
      
      <h3>Accommodation Tips</h3>
      <ul>
        <li>Consider hostels or guesthouses</li>
        <li>Use booking platforms with free cancellation</li>
        <li>Look for accommodations outside city centers</li>
        <li>Consider home-sharing options</li>
        <li>Book longer stays for discounts</li>
      </ul>
      
      <h3>Food and Dining</h3>
      <ul>
        <li>Eat where locals eat</li>
        <li>Cook some meals if you have kitchen access</li>
        <li>Take advantage of hotel breakfasts</li>
        <li>Avoid tourist trap restaurants</li>
        <li>Buy snacks from local markets</li>
      </ul>
      
      <h3>Activities and Sightseeing</h3>
      <ul>
        <li>Look for free walking tours</li>
        <li>Purchase city passes for multiple attractions</li>
        <li>Visit museums on free admission days</li>
        <li>Explore parks and public spaces</li>
        <li>Take advantage of student discounts</li>
      </ul>
      
      <h3>Transportation Savings</h3>
      <ul>
        <li>Use public transportation</li>
        <li>Walk when possible</li>
        <li>Consider ride-sharing services</li>
        <li>Rent bikes for city exploration</li>
        <li>Book transportation passes</li>
      </ul>
    `,
        tags: ["Budget Travel", "Money Saving", "Travel Tips", "Planning"],
        readTime: "6 min read",
        status: "draft",
    },
];
const seedBlogs = async () => {
    try {
        console.log("Starting blogs seeding...");
        // Connect to database
        const mongoURI = process.env.MONGODB_URI ||
            "mongodb+srv://sumondevcoder_db_user:Jqr3G7gvG2RolS4S@cluster0.6zmmsad.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
        await (0, db_1.default)(mongoURI);
        console.log("Connected to database");
        // Check if blogs already exist
        const existingBlogs = await blogs_model_1.Blog.find({});
        if (existingBlogs.length > 0) {
            console.log(`Found ${existingBlogs.length} existing blogs. Adding new blogs...`);
        }
        // Process each blog
        const insertedBlogs = [];
        for (const blogData of sampleBlogs) {
            const { categoryName, ...blogFields } = blogData;
            // Find or create category
            let category = await category_model_1.Category.findOne({ name: categoryName });
            if (!category) {
                category = await category_model_1.Category.create({ name: categoryName });
                console.log(`Created new category: ${categoryName}`);
            }
            // Create blog with category ID
            const blog = await blogs_model_1.Blog.create({
                ...blogFields,
                category: category._id,
            });
            insertedBlogs.push(blog);
            console.log(`✓ Inserted blog: "${blog.title}"`);
        }
        console.log(`\n✅ Successfully seeded ${insertedBlogs.length} blogs:`);
        console.log(`- Published: ${insertedBlogs.filter((b) => b.status === "published").length}`);
        console.log(`- Draft: ${insertedBlogs.filter((b) => b.status === "draft").length}`);
        // Show category breakdown
        const categoryCounts = {};
        for (const blog of insertedBlogs) {
            const category = await category_model_1.Category.findById(blog.category);
            if (category) {
                categoryCounts[category.name] =
                    (categoryCounts[category.name] || 0) + 1;
            }
        }
        console.log("\nBlogs by category:");
        Object.entries(categoryCounts).forEach(([category, count]) => {
            console.log(`  - ${category}: ${count}`);
        });
    }
    catch (error) {
        console.error("Error seeding blogs:", error);
        throw error;
    }
    finally {
        // Close database connection
        await mongoose_1.default.connection.close();
        console.log("\nDatabase connection closed");
    }
};
exports.seedBlogs = seedBlogs;
// If this file is run directly
if (require.main === module) {
    (0, exports.seedBlogs)()
        .then(() => {
        console.log("\n✅ Blogs seeding completed successfully");
        process.exit(0);
    })
        .catch((error) => {
        console.error("\n❌ Blogs seeding failed:", error);
        process.exit(1);
    });
}
//# sourceMappingURL=seedBlogs.js.map