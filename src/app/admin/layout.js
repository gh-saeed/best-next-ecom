/**
 * Admin Layout Component
 *
 * This component provides a consistent layout for all pages in the admin section.
 * It includes a sidebar for navigation and a main content area for the page's content.
 */
export default function AdminLayout({ children }) {
  // NOTE: This is a placeholder for an admin layout. In a real application,
  // this would include navigation links, user session checks, etc.
  // The links are non-functional as routing cannot be tested.
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold mb-4">Admin Panel</h2>
        <nav>
          <ul>
            <li>
              <a href="/admin" className="block py-2 px-4 rounded hover:bg-gray-700">Dashboard</a>
            </li>
            <li>
              <a href="/admin/products" className="block py-2 px-4 rounded hover:bg-gray-700">Products</a>
            </li>
            <li>
              <a href="/admin/orders" className="block py-2 px-4 rounded hover:bg-gray-700">Orders</a>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-8 bg-gray-100">
        {children}
      </main>
    </div>
  );
}
