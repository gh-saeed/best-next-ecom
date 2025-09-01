import clientPromise from '../../../../../lib/mongodb';
import { ObjectId } from 'mongodb';
import UserForm from '../../../../../components/admin/UserForm';
// import { updateUser } from '../../../_actions'; // This will be created later

async function getUser(id) {
  try {
    const client = await clientPromise;
    const db = client.db();
    const user = await db.collection('users').findOne({ _id: new ObjectId(id) });
    return JSON.parse(JSON.stringify(user));
  } catch (error) {
    console.error('Failed to fetch user:', error);
    return null;
  }
}

const Card = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-md">
    <h3 className="text-lg font-semibold mb-4 border-b pb-2">{title}</h3>
    <div className="space-y-4">{children}</div>
  </div>
);

const InfoRow = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="text-gray-600">{label}</span>
    <span className="font-medium text-gray-900">{value}</span>
  </div>
);

export default async function EditUserPage({ params }) {
  const user = await getUser(params.id);

  if (!user) {
    return <div>User not found.</div>;
  }

  // A placeholder action. The real action will be implemented later.
  const placeholderAction = async (formData) => {
    'use server';
    console.log("Form submitted. Updated user data:", Object.fromEntries(formData));
    // In the future, this will call the actual updateUser server action.
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit User: {user.username}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <UserForm user={user} formAction={placeholderAction} />
          </div>
        </div>
        <div className="lg:col-span-1 space-y-8">
          <Card title="User Wallet">
            <InfoRow label="Current Balance" value={`$${(user.walletBalance || 0).toFixed(2)}`} />
            <button
              type="button"
              className="w-full text-sm text-indigo-600 hover:underline"
              onClick={() => alert('This is a UI placeholder.')}
            >
              View Transaction History
            </button>
            <div className="pt-4 border-t">
               <label htmlFor="adjust-balance" className="block text-sm font-medium text-gray-700">Adjust Balance</label>
               <input type="number" name="adjust-balance" id="adjust-balance" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" placeholder="e.g., -50.00 or 100.00" />
               <button
                 type="button"
                 className="mt-2 w-full text-sm py-2 px-4 border rounded-md"
                 onClick={() => alert('This is a UI placeholder.')}
               >
                 Apply Adjustment
               </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
