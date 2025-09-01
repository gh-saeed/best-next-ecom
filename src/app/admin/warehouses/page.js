import clientPromise from '../../../lib/mongodb';
import Link from 'next/link';

async function getWarehouses() {
  try {
    const client = await clientPromise;
    const db = client.db();
    const warehouses = await db.collection('warehouses').find({}).sort({ name: 1 }).toArray();
    return JSON.parse(JSON.stringify(warehouses));
  } catch (error) {
    console.error('Failed to fetch warehouses:', error);
    return [];
  }
}

export default async function AdminWarehousesPage() {
  const warehouses = await getWarehouses();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Warehouses</h1>
        <Link href="/admin/warehouses/new" className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
          + Add Warehouse
        </Link>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="py-3 px-6">Name</th>
                <th scope="col" className="py-3 px-6">Location</th>
                <th scope="col" className="py-3 px-6">Default</th>
                <th scope="col" className="py-3 px-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {warehouses.length > 0 ? (
                warehouses.map((warehouse) => (
                  <tr key={warehouse._id} className="bg-white border-b hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{warehouse.name}</td>
                    <td className="py-4 px-6">{`${warehouse.location?.city}, ${warehouse.location?.state}`}</td>
                    <td className="py-4 px-6">{warehouse.isDefault ? 'Yes' : 'No'}</td>
                    <td className="py-4 px-6">
                      {/* Edit link can be added later */}
                      <Link href={`/admin/warehouses/${warehouse._id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="py-4 px-6 text-center text-gray-500">
                    No warehouses found.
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
