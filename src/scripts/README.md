# Database Seeding Scripts

This directory contains scripts to seed the database with sample data for development and testing purposes.

## Query Seeding

The query seeding scripts populate the database with sample query data for all three form types:

### Form Types Included:

1. **Hajj & Umrah Queries** - Religious pilgrimage inquiries
2. **Package Tour Queries** - Travel package bookings
3. **Group Ticket Queries** - Group flight bookings

### Sample Data Overview:

- **Total Queries**: 16 sample queries

  - 5 Hajj & Umrah queries
  - 6 Package Tour queries
  - 5 Group Ticket queries

- **Status Distribution**:
  - Pending: New inquiries awaiting review
  - Reviewed: Queries that have been checked
  - Contacted: Customers that have been reached
  - Closed: Completed or cancelled queries

### Files:

- `seedQueries.ts` - Contains the sample data and seeding logic
- `runSeedQueries.ts` - Runner script that loads environment variables and executes seeding
- `clearAndSeedQueries.ts` - Clears existing queries and seeds fresh data

## Usage

### Option 1: Add to Existing Data

To add sample queries to your existing database without removing current data:

```bash
npm run seed:queries
```

This will:

- Connect to your database
- Add 16 new sample queries
- Keep all existing queries intact
- Display a summary of added queries

### Option 2: Fresh Start (Clear and Seed)

To clear all existing queries and seed with fresh sample data:

```bash
npm run seed:queries:fresh
```

⚠️ **WARNING**: This will permanently delete all existing queries in the database!

This will:

- Connect to your database
- Delete ALL existing queries
- Seed with fresh sample data
- Display a summary of the operation

### Direct Execution

You can also run the scripts directly using ts-node:

```bash
# Add to existing data
ts-node src/scripts/runSeedQueries.ts

# Clear and seed fresh
ts-node src/scripts/clearAndSeedQueries.ts
```

## Environment Variables

Make sure your `.env` file is properly configured with:

```env
MONGODB_URI=mongodb://localhost:27017/gateway-holidays
# or your MongoDB Atlas connection string
```

## Sample Data Details

### Hajj & Umrah Queries Include:

- Various accommodation types (2-5 star)
- Different group sizes and compositions
- Multiple airline ticket categories
- Various stay durations in Makkah and Madinah
- Special requirements and preferences

### Package Tour Queries Include:

- Multiple destinations (Thailand, Malaysia, Turkey, Singapore, UAE, Nepal)
- Different group sizes
- Visa requirements
- Special interests (honeymoon, family vacation, historical tours)

### Group Ticket Queries Include:

- Corporate bookings
- Educational tours
- Sports teams
- Wedding parties
- Medical missions
- Alumni groups

## Customization

To customize the sample data:

1. Edit `seedQueries.ts`
2. Modify the `sampleQueries` array with your desired data
3. Follow the IQuery interface structure from `models/query.model.ts`
4. Run the seeding script

## Troubleshooting

### Connection Issues

If you encounter database connection errors:

1. Verify your MongoDB is running (local) or accessible (Atlas)
2. Check your MONGODB_URI in `.env`
3. Ensure your IP is whitelisted (for MongoDB Atlas)
4. Check network connectivity

### Permission Issues

If you get permission errors:

1. Ensure your database user has write permissions
2. Verify the database name matches your configuration

### Duplicate Key Errors

If you encounter duplicate key errors:

1. Use `npm run seed:queries:fresh` to clear existing data first
2. Or manually clear the queries collection in your database

## Additional Notes

- The seeding script uses the same Query model as your application
- All validation rules from the model are applied
- Timestamps (createdAt, updatedAt) are automatically generated
- The script will exit with code 0 on success or code 1 on failure
- Safe to run multiple times (adds new records each time)

## Related Scripts

- `seedVisaTypes.ts` - Seeds visa type data
- `initialize-review-orders.ts` - Initializes review ordering

For questions or issues, please contact the development team.
