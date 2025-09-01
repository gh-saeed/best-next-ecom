import clientPromise from '../../../lib/mongodb';
import Link from 'next/link';

async function getDiscounts() {
  try {
    const client = await clientPromise;
    const db = client.db();
    const discounts = await db.collection('discounts').find({}).sort({ createdAt: -1 }).toArray();
    return JSON.parse(JSON.stringify(discounts));
  } catch (error) {
    console.error('Failed to fetch discounts:', error);
    return [];
  }
}

export default async function AdminDiscountsPage() {
  const discounts = await getDiscounts();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Discount Codes</h1>
        <Link href="/admin/discounts/new" className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
          + Add Discount
        </Link>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="py-3 px-6">Code</th>
                <th scope="col" className="py-3 px-6">Type</th>
                <th scope="col" className="py-3 px-6">Value</th>
                <th scope="col" className="py-3 px-6">Usage</th>
                <th scope="col" className="py-3 px-6">Expires</th>
                <th scope="col" className="py-3 px-6">Status</th>
                <th scope="col" className="py-3 px-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {discounts.length > 0 ? (
                discounts.map((discount) => (
                  <tr key={discount._id} className="bg-white border-b hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{discount.code}</td>
                    <td className="py-4 px-6 capitalize">{discount.type}</td>
                    <td className="py-4 px-6">{discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value.toFixed(2)}`}</td>
                    <td className="py-4 px-6">{discount.usageCount} / {discount.usageLimit}</td>
                    <td className="py-4 px-6">{discount.expiryDate ? new Date(discount.expiryDate).toLocaleDateString() : 'Never'}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        discount.status === 'active' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {discount.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <Link href={`/admin/discounts/${discount._id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-4 px-6 text-center text-gray-500">
                    No discount codes found.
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
