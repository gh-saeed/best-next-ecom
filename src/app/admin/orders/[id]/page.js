import clientPromise from '../../../../lib/mongodb';
import { ObjectId } from 'mongodb';
import UpdateStatusForm from '../../../../components/admin/UpdateStatusForm';

async function getOrder(id) {
  try {
    const client = await clientPromise;
    const db = client.db();
    const order = await db.collection('orders').findOne({ _id: new ObjectId(id) });
    if (!order) return null;
    return JSON.parse(JSON.stringify(order));
  } catch (error) {
    console.error('Failed to fetch order:', error);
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
  <div className="flex justify-between">
    <span className="text-gray-600">{label}</span>
    <span className="font-medium text-gray-900">{value}</span>
  </div>
);

export default async function OrderDetailsPage({ params }) {
  const order = await getOrder(params.id);

  if (!order) {
    return <div>Order not found.</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Order Details</h1>
      <p className="text-gray-500 mb-6">Order ID: {order.orderId}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          <Card title="Order Items">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Product</th>
                  <th className="text-center py-2">Quantity</th>
                  <th className="text-right py-2">Price</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items?.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3">{item.name}</td>
                    <td className="text-center py-3">{item.quantity}</td>
                    <td className="text-right py-3">${item.price?.toFixed(2)}</td>
                    <td className="text-right py-3">${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-bold">
                  <td colSpan="3" className="text-right py-3">Grand Total</td>
                  <td className="text-right py-3">${order.totalAmount?.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </Card>

          <Card title="Status History">
            <UpdateStatusForm orderId={order._id} currentStatus={order.status} />
            <ul className="mt-6">
              {order.statusHistory?.map((history, index) => (
                <li key={index} className="border-b py-2">
                  <p>Status changed to <span className="font-semibold">{history.status}</span> on {new Date(history.changedAt).toLocaleString()}</p>
                  {history.notes && <p className="text-sm text-gray-500 mt-1">Notes: {history.notes}</p>}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Sidebar Column */}
        <div className="lg:col-span-1 space-y-8">
          <Card title="Customer Details">
            <InfoRow label="Name" value={order.customerDetails?.name} />
            <InfoRow label="Email" value={order.customerDetails?.email} />
            <InfoRow label="Phone" value={order.customerDetails?.phone} />
          </Card>

          <Card title="Shipping Address">
            <p className="text-gray-800">
              {order.shippingAddress?.addressLine1}<br />
              {order.shippingAddress?.addressLine2 && <>{order.shippingAddress.addressLine2}<br /></>}
              {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}<br />
              {order.shippingAddress?.country}
            </p>
          </Card>

          <Card title="Payment Details">
            <InfoRow label="Method" value={order.paymentDetails?.method} />
            <InfoRow label="Status" value={order.paymentDetails?.paymentStatus} />
            <InfoRow label="Transaction ID" value={order.paymentDetails?.transactionId} />
          </Card>
        </div>
      </div>
    </div>
  );
}
