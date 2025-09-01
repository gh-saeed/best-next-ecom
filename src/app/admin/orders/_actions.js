'use server';

/**
 * Order Data Structure (Schema)
 *
 * This is a conceptual schema for the 'orders' collection in MongoDB.
 *
 * {
 *   _id: ObjectId,
 *   orderId: String, // Human-readable, unique order identifier (e.g., "2024-0001")
 *   customerDetails: {
 *     name: String,
 *     email: String,
 *     phone: String,
 *   },
 *   items: [
 *     {
 *       productId: ObjectId,
 *       name: String,        // Product name at time of purchase
 *       price: Number,       // Price per unit at time of purchase
 *       quantity: Number,
 *     }
 *   ],
 *   totalAmount: Number,
 *   status: String, // e.g., 'Pending', 'Paid', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'
 *   statusHistory: [
 *     {
 *       status: String,
 *       changedAt: Date,
 *       notes: String, // Optional notes by admin
 *     }
 *   ],
 *   shippingAddress: {
 *     addressLine1: String,
 *     addressLine2: String,
 *     city: String,
 *     state: String,
 *     postalCode: String,
 *     country: String,
 *   },
 *   paymentDetails: {
 *     method: String, // e.g., 'Stripe', 'PayPal', 'Manual'
 *     transactionId: String,
 *     paymentStatus: String, // e.g., 'Paid', 'Unpaid'
 *   },
 *   createdAt: Date,
 *   updatedAt: Date,
 *   notes: String, // General notes about the order
 * }
 */

import clientPromise from '../../../lib/mongodb';
import { ObjectId } from 'mongodb';
import { revalidatePath } from 'next/cache';

/**
 * Updates the status of an order and adds an entry to its history.
 * @param {string} orderId - The string representation of the order's ObjectId.
 * @param {FormData} formData - The form data containing the new status and notes.
 */
export async function updateOrderStatus(orderId, formData) {
  const newStatus = formData.get('status');
  const notes = formData.get('notes');

  if (!orderId || !newStatus) {
    return { error: 'Order ID and new status are required.' };
  }

  try {
    const client = await clientPromise;
    const db = client.db();
    const ordersCollection = db.collection('orders');

    const statusHistoryEntry = {
      status: newStatus,
      changedAt: new Date(),
      notes: notes || '',
    };

    const result = await ordersCollection.updateOne(
      { _id: new ObjectId(orderId) },
      {
        $set: { status: newStatus, updatedAt: new Date() },
        $push: { statusHistory: statusHistoryEntry },
      }
    );

    if (result.matchedCount === 0) {
      throw new Error('Order not found.');
    }

    console.log(`Order ${orderId} status updated to ${newStatus}`);

  } catch (error) {
    console.error('Failed to update order status:', error);
    return { error: 'Something went wrong. Could not update order status.' };
  }

  // Revalidate the order details page to show the updated status and history.
  revalidatePath(`/admin/orders/${orderId}`);
  // Also revalidate the main orders list page.
  revalidatePath('/admin/orders');
}
