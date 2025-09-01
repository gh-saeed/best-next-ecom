/**
 * Admin Dashboard Page
 *
 * This is the main page for the admin section.
 */
export default function AdminDashboardPage() {
  // NOTE: In a real app, the `a` tag should be a Next.js `Link` component
  // for client-side navigation. e.g., import Link from 'next/link';
  // <Link href="/admin/products/new">...</Link>
  // Due to the non-runnable environment, standard `a` tags are used as placeholders.

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <p className="mb-8">Welcome to the admin panel. From here you can manage your store's products, orders, and settings.</p>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <a
          href="/admin/products/new"
          className="inline-block bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
        >
          Add New Product
        </a>
      </div>
    </div>
  );
}
