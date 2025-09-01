import DiscountForm from '../../../../components/admin/DiscountForm';

export default function NewDiscountPage() {
  // A placeholder action. The real action will be implemented later.
  const placeholderAction = async (formData) => {
    'use server';
    console.log("Form submitted. Discount data:", Object.fromEntries(formData));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Add a New Discount Code</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <DiscountForm formAction={placeholderAction} />
      </div>
    </div>
  );
}
