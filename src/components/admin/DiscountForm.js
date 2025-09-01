/**
 * Discount Form Component
 *
 * Renders a form for creating or editing a discount code.
 */
export default function DiscountForm({ discount, formAction }) {
  const inputStyle = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";
  const labelStyle = "block text-sm font-medium text-gray-700";

  return (
    <form action={formAction} className="space-y-6">
      {discount?._id && <input type="hidden" name="_id" value={discount._id} />}

      <div>
        <label htmlFor="code" className={labelStyle}>Discount Code</label>
        <input type="text" name="code" id="code" defaultValue={discount?.code} className={inputStyle} required placeholder="e.g., SUMMER25" />
      </div>

      <div>
        <label htmlFor="description" className={labelStyle}>Description</label>
        <input type="text" name="description" id="description" defaultValue={discount?.description} className={inputStyle} placeholder="e.g., 25% off all summer items" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="type" className={labelStyle}>Discount Type</label>
          <select name="type" id="type" defaultValue={discount?.type || 'percentage'} className={inputStyle}>
            <option value="percentage">Percentage</option>
            <option value="fixed">Fixed Amount</option>
          </select>
        </div>
        <div>
          <label htmlFor="value" className={labelStyle}>Value</label>
          <input type="number" name="value" id="value" defaultValue={discount?.value} className={inputStyle} step="0.01" required placeholder="e.g., 25 or 10.00" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="usageLimit" className={labelStyle}>Usage Limit</label>
          <input type="number" name="usageLimit" id="usageLimit" defaultValue={discount?.usageLimit} className={inputStyle} placeholder="Leave blank for unlimited" />
        </div>
        <div>
          <label htmlFor="status" className={labelStyle}>Status</label>
          <select name="status" id="status" defaultValue={discount?.status || 'active'} className={inputStyle}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="startDate" className={labelStyle}>Start Date (optional)</label>
          <input type="datetime-local" name="startDate" id="startDate" defaultValue={discount?.startDate?.slice(0, 16)} className={inputStyle} />
        </div>
        <div>
          <label htmlFor="expiryDate" className={labelStyle}>Expiry Date (optional)</label>
          <input type="datetime-local" name="expiryDate" id="expiryDate" defaultValue={discount?.expiryDate?.slice(0, 16)} className={inputStyle} />
        </div>
      </div>

      <div>
        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Save Discount Code
        </button>
      </div>
    </form>
  );
}
