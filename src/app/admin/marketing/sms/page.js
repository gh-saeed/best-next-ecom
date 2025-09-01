export default function SmsPage() {
  const labelStyle = "block text-sm font-medium text-gray-700";
  const inputStyle = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Send SMS Blast</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <form className="space-y-6">
          <div>
            <label htmlFor="recipientGroup" className={labelStyle}>Recipient Group</label>
            <select name="recipientGroup" id="recipientGroup" className={inputStyle}>
              <option>All Customers with Phone Numbers</option>
              <option>Customers who opted-in for SMS marketing</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className={labelStyle}>SMS Message</label>
            <textarea
              name="message"
              id="message"
              rows="5"
              className={inputStyle}
              placeholder="Write your SMS content here..."
              maxLength="160"
            ></textarea>
            <p className="mt-2 text-xs text-gray-500">
              Character limit is typically 160 characters for a standard SMS.
            </p>
          </div>

          <div>
            <button
              type="button"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              onClick={() => alert('This is a UI placeholder. No SMS will be sent.')}
            >
              Send SMS
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
