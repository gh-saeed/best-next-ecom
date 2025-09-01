import clientPromise from '../../../lib/mongodb';
import Link from 'next/link';
import { deleteProduct } from '../_actions';

/**
 * Admin Products Page
 *
 * This page displays a list of all products in a table.
 * It fetches the data directly from MongoDB.
 */
async function getProducts() {
  // This function is defined outside the component to be reusable
  // and to make it clear that it's a server-side data fetching operation.
  try {
    const client = await clientPromise;
    const db = client.db();
    const products = await db.collection('products').find({}).sort({ createdAt: -1 }).toArray();
    // The toArray() method is important to resolve the cursor from find()

    // MongoDB by default returns _id as an ObjectId object, which is not serializable
    // for the client component if we were to pass it down. We need to convert it to a string.
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error('Failed to fetch products:', error);
    // In a real app, you'd want to handle this error more gracefully.
    // For now, we'll return an empty array.
    return [];
  }
}

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Products</h1>
        <Link href="/admin/products/new" className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
          + Add Product
        </Link>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="py-3 px-6">Name</th>
                <th scope="col" className="py-3 px-6">Status</th>
                <th scope="col" className="py-3 px-6">Price</th>
                <th scope="col" className="py-3 px-6">Stock</th>
                <th scope="col" className="py-3 px-6">Brand</th>
                <th scope="col" className="py-3 px-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product._id} className="bg-white border-b hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{product.name}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        product.status === 'active' ? 'bg-green-100 text-green-800' :
                        product.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">${product.price?.toFixed(2)}</td>
                    <td className="py-4 px-6">{product.stock}</td>
                    <td className="py-4 px-6">{product.brand}</td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <Link href={`/admin/products/${product._id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
                        <form action={deleteProduct}>
                          <input type="hidden" name="_id" value={product._id} />
                          <button type="submit" className="text-red-600 hover:underline">Delete</button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-4 px-6 text-center text-gray-500">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
