/**
 * User Form Component
 *
 * Renders a form for creating or editing a user.
 * The actual server action for submission is passed as a prop.
 *
 * NOTE ON SECURITY: This form includes a password field for UI completeness.
 * However, the backend logic for securely hashing and storing passwords is NOT
 * yet implemented and must be handled with extreme care.
 *
 * Props:
 * - user (optional): The user object to edit.
 * - formAction (function): The server action to be called on form submission.
 */
export default function UserForm({ user, formAction }) {
  const inputStyle = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";
  const labelStyle = "block text-sm font-medium text-gray-700";

  return (
    <form action={formAction} className="space-y-6">
      {user?._id && <input type="hidden" name="_id" value={user._id} />}

      <div>
        <label htmlFor="username" className={labelStyle}>Username</label>
        <input type="text" name="username" id="username" defaultValue={user?.username} className={inputStyle} required />
      </div>

      <div>
        <label htmlFor="email" className={labelStyle}>Email</label>
        <input type="email" name="email" id="email" defaultValue={user?.email} className={inputStyle} required />
      </div>

      <div>
        <label htmlFor="phone" className={labelStyle}>Phone</label>
        <input type="tel" name="phone" id="phone" defaultValue={user?.phone} className={inputStyle} />
      </div>

      <div>
        <label htmlFor="password" className={labelStyle}>Password</label>
        <input type="password" name="password" id="password" className={inputStyle} placeholder={user ? "Leave blank to keep unchanged" : "Set initial password"} />
        <p className="mt-1 text-xs text-gray-500">Security warning: Password handling is not yet implemented.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="role" className={labelStyle}>Role</label>
          <input type="text" name="role" id="role" defaultValue={user?.role} className={inputStyle} placeholder="e.g., admin, editor" />
        </div>
        <div>
          <label htmlFor="status" className={labelStyle}>Status</label>
          <select name="status" id="status" defaultValue={user?.status || 'active'} className={inputStyle}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      <div>
        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Save User
        </button>
      </div>
    </form>
  );
}
