import { updateOrderStatus } from '../../app/admin/orders/_actions';

const ORDER_STATUSES = [
  'Pending',
  'Paid',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
  'Refunded'
];

export default function UpdateStatusForm({ orderId, currentStatus }) {
  // Bind the orderId to the server action
  const updateOrderStatusWithId = updateOrderStatus.bind(null, orderId);

  return (
    <form action={updateOrderStatusWithId} className="p-4 bg-gray-50 rounded-md border">
      <h4 className="font-semibold mb-2">Update Order Status</h4>
      <div className="space-y-4">
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">New Status</label>
          <select
            name="status"
            id="status"
            defaultValue={currentStatus}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            {ORDER_STATUSES.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Notes (optional)</label>
          <textarea
            name="notes"
            id="notes"
            rows="3"
            placeholder="e.g., Tracking number added."
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          ></textarea>
        </div>
        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Update Status
          </button>
        </div>
      </div>
    </form>
  );
}
