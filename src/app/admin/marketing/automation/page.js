const AutomationRuleCard = ({ title, trigger, action }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    <div className="mt-4 space-y-2">
      <div>
        <span className="font-medium">Trigger:</span>
        <p className="text-gray-600">{trigger}</p>
      </div>
      <div>
        <span className="font-medium">Action:</span>
        <p className="text-gray-600">{action}</p>
      </div>
    </div>
    <div className="mt-6 flex justify-end space-x-3">
      <button type="button" className="text-sm text-gray-500 hover:text-gray-700">Configure</button>
      <label htmlFor={`toggle-${title}`} className="flex items-center cursor-pointer">
        <div className="relative">
          <input type="checkbox" id={`toggle-${title}`} className="sr-only" defaultChecked />
          <div className="block bg-gray-600 w-10 h-6 rounded-full"></div>
          <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition"></div>
        </div>
      </label>
    </div>
  </div>
);

export default function MarketingAutomationPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Marketing Automation</h1>
        <button type="button" className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
          + New Automation Rule
        </button>
      </div>
      <p className="text-gray-600 mb-8">
        Set up automated marketing campaigns based on user actions and events.
        This is a conceptual UI and is not functional.
      </p>

      <div className="space-y-6">
        <AutomationRuleCard
          title="New User Welcome"
          trigger="A new user successfully registers an account."
          action="Send the 'Welcome Series' email campaign."
        />
        <AutomationRuleCard
          title="First Purchase Bonus"
          trigger="A customer completes their first purchase."
          action="Add $5.00 to their user wallet as a thank you bonus."
        />
        <AutomationRuleCard
          title="Abandoned Cart Reminder"
          trigger="A user adds items to their cart but does not complete the purchase within 3 hours."
          action="Send a reminder email with the contents of their cart."
        />
        <AutomationRuleCard
          title="Cancellation Feedback"
          trigger="An order status is changed to 'Cancelled'."
          action="Send an SMS to the customer asking for feedback on their experience."
        />
      </div>
    </div>
  );
}
