import clientPromise from '../../lib/mongodb';

async function getWarehouses() {
  try {
    const client = await clientPromise;
    const db = client.db();
    return await db.collection('warehouses').find({}).sort({ name: 1 }).toArray();
  } catch (error) {
    console.error('Failed to fetch warehouses for form:', error);
    return [];
  }
}

export default async function ProductForm({ product, formAction }) {
  const warehouses = await getWarehouses();
  const inputStyle = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";
  const labelStyle = "block text-sm font-medium text-gray-700";

  return (
    <form action={formAction} className="space-y-8">
      {/* Hidden input for the product ID if we are editing */}
      {product?._id && <input type="hidden" name="_id" value={product._id} />}

      {/* Basic Information */}
      <fieldset className="p-4 border rounded-md">
        <legend className="text-lg font-medium text-gray-900">Basic Information</legend>
        <div className="space-y-4 mt-2">
          <div>
            <label htmlFor="name" className={labelStyle}>Product Name</label>
            <input type="text" name="name" id="name" defaultValue={product?.name} className={inputStyle} required />
          </div>
          <div>
            <label htmlFor="slug" className={labelStyle}>Slug</label>
            <input type="text" name="slug" id="slug" defaultValue={product?.slug} className={inputStyle} placeholder="e.g., modern-ecommerce-course" />
          </div>
          <div>
            <label htmlFor="description" className={labelStyle}>Description</label>
            <textarea name="description" id="description" rows="4" defaultValue={product?.description} className={inputStyle}></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="category" className={labelStyle}>Category</label>
              <input type="text" name="category" id="category" defaultValue={product?.category} className={inputStyle} />
            </div>
            <div>
              <label htmlFor="brand" className={labelStyle}>Brand</label>
              <input type="text" name="brand" id="brand" defaultValue={product?.brand} className={inputStyle} />
            </div>
          </div>
          <div>
            <label htmlFor="tags" className={labelStyle}>Tags (comma-separated)</label>
            <input type="text" name="tags" id="tags" defaultValue={product?.tags?.join(', ')} className={inputStyle} />
          </div>
          <div>
            <label htmlFor="status" className={labelStyle}>Status</label>
            <select name="status" id="status" defaultValue={product?.status || 'active'} className={inputStyle}>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
      </fieldset>

      {/* Pricing */}
      <fieldset className="p-4 border rounded-md">
        <legend className="text-lg font-medium text-gray-900">Pricing</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
          <div>
            <label htmlFor="price" className={labelStyle}>Price</label>
            <input type="number" name="price" id="price" defaultValue={product?.price} className={inputStyle} step="0.01" required />
          </div>
          <div>
            <label htmlFor="discountPrice" className={labelStyle}>Discount Price</label>
            <input type="number" name="discountPrice" id="discountPrice" defaultValue={product?.discountPrice} className={inputStyle} step="0.01" />
          </div>
        </div>
      </fieldset>

      {/* Inventory by Warehouse */}
      <fieldset className="p-4 border rounded-md">
        <legend className="text-lg font-medium text-gray-900">Inventory</legend>
        <div className="space-y-4 mt-2">
          {warehouses.map(warehouse => {
            const inventoryItem = product?.inventory?.find(
              item => item.warehouseId === warehouse._id.toString()
            );
            return (
              <div key={warehouse._id.toString()} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <label htmlFor={`stock-${warehouse._id.toString()}`} className={labelStyle}>
                  {warehouse.name}
                </label>
                <input
                  type="number"
                  // This name convention allows the server action to parse the inventory data.
                  name={`inventory[${warehouse._id.toString()}]`}
                  id={`stock-${warehouse._id.toString()}`}
                  defaultValue={inventoryItem?.stock || 0}
                  className={inputStyle}
                  placeholder="Stock count"
                />
              </div>
            );
          })}
          {warehouses.length === 0 && (
            <p className="text-sm text-gray-500">
              No warehouses found. Please <a href="/admin/warehouses/new" className="text-indigo-600 underline">add a warehouse</a> first.
            </p>
          )}
          <div className="pt-4">
              <label htmlFor="weight" className={labelStyle}>Weight (kg)</label>
              <input type="number" name="weight" id="weight" defaultValue={product?.weight} step="0.01" className={inputStyle} />
          </div>
        </div>
      </fieldset>

      {/* Details */}
      <fieldset className="p-4 border rounded-md">
        <legend className="text-lg font-medium text-gray-900">Details</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
          <div>
            <label htmlFor="preparationTime" className={labelStyle}>Preparation Time (days)</label>
            <input type="number" name="preparationTime" id="preparationTime" defaultValue={product?.preparationTime} className={inputStyle} />
          </div>
          <div>
            <label htmlFor="warranty" className={labelStyle}>Warranty</label>
            <input type="text" name="warranty" id="warranty" defaultValue={product?.warranty} className={inputStyle} placeholder="e.g., 1 Year" />
          </div>
        </div>
        <div>
            <label htmlFor="shipping" className={labelStyle}>Shipping Info</label>
            <input type="text" name="shipping" id="shipping" defaultValue={product?.shipping} className={inputStyle} />
        </div>
      </fieldset>

      {/* Media */}
      <fieldset className="p-4 border rounded-md">
        <legend className="text-lg font-medium text-gray-900">Media</legend>
        <div className="mt-2">
            <label htmlFor="images" className={labelStyle}>Image/Video URLs (one per line)</label>
            <textarea name="images" id="images" rows="4" defaultValue={product?.images?.join('\\n')} className={inputStyle} placeholder="https://.../image1.png\nhttps://.../video1.mp4"></textarea>
        </div>
      </fieldset>

      {/* Advanced */}
      <fieldset className="p-4 border rounded-md">
        <legend className="text-lg font-medium text-gray-900">Advanced</legend>
        <div className="space-y-4 mt-2">
            <div>
              <label htmlFor="attributes" className={labelStyle}>Attributes (JSON format)</label>
              <textarea name="attributes" id="attributes" rows="4" defaultValue={product?.attributes ? JSON.stringify(product.attributes, null, 2) : ''} className={inputStyle} placeholder='{\n  "color": "Blue",\n  "size": "Large"\n}'></textarea>
            </div>
            <div>
              <label htmlFor="variations" className={labelStyle}>Variations (JSON format)</label>
              <textarea name="variations" id="variations" rows="4" defaultValue={product?.variations ? JSON.stringify(product.variations, null, 2) : ''} className={inputStyle}></textarea>
            </div>
        </div>
      </fieldset>

      {/* Wholesale */}
      <fieldset className="p-4 border rounded-md">
        <legend className="text-lg font-medium text-gray-900">Wholesale</legend>
        <div className="space-y-4 mt-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label htmlFor="wholesalePricePerBox" className={labelStyle}>Price Per Box</label>
                    <input type="number" name="wholesalePricePerBox" id="wholesalePricePerBox" defaultValue={product?.wholesale?.pricePerBox} className={inputStyle} step="0.01" />
                </div>
                <div>
                    <label htmlFor="wholesaleQtyPerBox" className={labelStyle}>Qty Per Box</label>
                    <input type="number" name="wholesaleQtyPerBox" id="wholesaleQtyPerBox" defaultValue={product?.wholesale?.qtyPerBox} className={inputStyle} />
                </div>
                <div>
                    <label htmlFor="wholesaleMinOrder" className={labelStyle}>Minimum Order</label>
                    <input type="number" name="wholesaleMinOrder" id="wholesaleMinOrder" defaultValue={product?.wholesale?.minOrder} className={inputStyle} />
                </div>
            </div>
            <div className="flex items-center">
                <input type="checkbox" name="wholesaleShowToPartners" id="wholesaleShowToPartners" defaultChecked={product?.wholesale?.showToPartners} className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                <label htmlFor="wholesaleShowToPartners" className="ml-2 block text-sm text-gray-900">Show to partner users only</label>
            </div>
        </div>
      </fieldset>

      <div>
        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Save Product
        </button>
      </div>
    </form>
  );
}
