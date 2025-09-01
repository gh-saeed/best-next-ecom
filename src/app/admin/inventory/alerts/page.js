const Card = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    <div className="mt-4 space-y-4">{children}</div>
  </div>
);

export default function LowStockAlertsPage() {
  const labelStyle = "block text-sm font-medium text-gray-700";
  const inputStyle = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Low-Stock Alerts</h1>
      <p className="text-gray-600 mb-8">
        Configure automated alerts to be notified when inventory for a product is running low.
        This is a conceptual UI and is not functional.
      </p>

      <div className="space-y-8">
        <Card title="Notification Settings">
          <div>
            <label htmlFor="notificationEmail" className={labelStyle}>Send alert emails to:</label>
            <input type="email" name="notificationEmail" id="notificationEmail" className={inputStyle} defaultValue="inventory.manager@example.com" />
          </div>
        </Card>

        <Card title="Global Alert Threshold">
          <p className="text-sm text-gray-600">
            Receive an alert for any product in any warehouse when its stock drops below this level.
          </p>
          <div className="flex items-center space-x-4">
            <label htmlFor="globalThreshold" className={labelStyle}>Global Threshold:</label>
            <input type="number" name="globalThreshold" id="globalThreshold" className={inputStyle} defaultValue="10" />
          </div>
        </Card>

        <Card title="Warehouse-Specific Thresholds (Overrides Global)">
          <p className="text-sm text-gray-600">
            Set custom alert thresholds for specific warehouses.
          </p>
          <div className="space-y-3">
            <div className="flex items-center space-x-4">
              <label htmlFor="warehouse1" className="w-1/3">{`Main Warehouse`}</label>
              <input type="number" name="warehouse1" id="warehouse1" className={inputStyle} defaultValue="5" />
            </div>
            <div className="flex items-center space-x-4">
              <label htmlFor="warehouse2" className="w-1/3">{`West Coast Distribution`}</label>
              <input type="number" name="warehouse2" id="warehouse2" className={inputStyle} placeholder="Use global threshold" />
            </div>
          </div>
        </Card>

        <div className="flex justify-end">
            <button
              type="button"
              className="py-2 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
              onClick={() => alert('This is a UI placeholder.')}
            >
              Save Alert Settings
            </button>
        </div>
      </div>
    </div>
  );
}
