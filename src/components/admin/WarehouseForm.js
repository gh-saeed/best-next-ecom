/**
 * Warehouse Form Component
 *
 * Renders a form for creating or editing a warehouse.
 */
export default function WarehouseForm({ warehouse, formAction }) {
  const inputStyle = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";
  const labelStyle = "block text-sm font-medium text-gray-700";

  return (
    <form action={formAction} className="space-y-6">
      {warehouse?._id && <input type="hidden" name="_id" value={warehouse._id} />}

      <div>
        <label htmlFor="name" className={labelStyle}>Warehouse Name</label>
        <input type="text" name="name" id="name" defaultValue={warehouse?.name} className={inputStyle} required placeholder="e.g., Main Warehouse" />
      </div>

      <fieldset className="p-4 border rounded-md">
        <legend className="text-lg font-medium text-gray-900">Location</legend>
        <div className="space-y-4 mt-2">
          <div>
            <label htmlFor="address" className={labelStyle}>Address</label>
            <input type="text" name="address" id="address" defaultValue={warehouse?.location?.address} className={inputStyle} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="city" className={labelStyle}>City</label>
              <input type="text" name="city" id="city" defaultValue={warehouse?.location?.city} className={inputStyle} />
            </div>
            <div>
              <label htmlFor="state" className={labelStyle}>State / Province</label>
              <input type="text" name="state" id="state" defaultValue={warehouse?.location?.state} className={inputStyle} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="postalCode" className={labelStyle}>Postal Code</label>
              <input type="text" name="postalCode" id="postalCode" defaultValue={warehouse?.location?.postalCode} className={inputStyle} />
            </div>
            <div>
              <label htmlFor="country" className={labelStyle}>Country</label>
              <input type="text" name="country" id="country" defaultValue={warehouse?.location?.country} className={inputStyle} />
            </div>
          </div>
        </div>
      </fieldset>

      <div className="flex items-center">
        <input type="checkbox" name="isDefault" id="isDefault" defaultChecked={warehouse?.isDefault} className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
        <label htmlFor="isDefault" className="ml-2 block text-sm text-gray-900">Set as default warehouse</label>
      </div>

      <div>
        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Save Warehouse
        </button>
      </div>
    </form>
  );
}
