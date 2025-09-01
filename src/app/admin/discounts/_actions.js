'use server';

/**
 * Discount Code Data Structure (Schema)
 *
 * This is a conceptual schema for the 'discounts' collection in MongoDB.
 *
 * {
 *   _id: ObjectId,
 *   code: String, // The discount code string, e.g., "SUMMER25"
 *   type: String, // 'percentage' or 'fixed'
 *   value: Number, // The discount amount (e.g., 25 for 25% or 10 for $10)
 *   description: String, // Optional description of the discount
 *
 *   usageLimit: Number, // Total number of times the code can be used
 *   usageCount: Number, // How many times the code has been used (starts at 0)
 *
 *   startDate: Date, // When the discount becomes active
 *   expiryDate: Date, // When the discount expires
 *
 *   status: String, // 'active', 'inactive', 'expired'
 *
 *   createdAt: Date,
 *   updatedAt: Date,
 * }
 */

// Server actions for discount management will be added here in the future.
