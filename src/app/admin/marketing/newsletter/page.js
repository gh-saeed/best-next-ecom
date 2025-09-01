export default function NewsletterPage() {
  const labelStyle = "block text-sm font-medium text-gray-700";
  const inputStyle = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Compose Newsletter</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <form className="space-y-6">
          <div>
            <label htmlFor="subject" className={labelStyle}>Subject</label>
            <input type="text" name="subject" id="subject" className={inputStyle} placeholder="e.g., Our Biggest Summer Sale Yet!" />
          </div>

          <div>
            <label htmlFor="recipientGroup" className={labelStyle}>Recipient Group</label>
            <select name="recipientGroup" id="recipientGroup" className={inputStyle}>
              <option>All Newsletter Subscribers</option>
              <option>All Customers</option>
              <option>Customers with > 3 purchases</option>
            </select>
          </div>

          <div>
            <label htmlFor="body" className={labelStyle}>Newsletter Body</label>
            <textarea
              name="body"
              id="body"
              rows="12"
              className={inputStyle}
              placeholder="Write your newsletter content here... Supports Markdown."
            ></textarea>
            <p className="mt-2 text-xs text-gray-500">
              This is a placeholder. In a real app, this would be a rich text (WYSIWYG) editor.
            </p>
          </div>

          <div>
            <button
              type="button"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              onClick={() => alert('This is a UI placeholder. No email will be sent.')}
            >
              Send Newsletter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
