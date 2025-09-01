import WarehouseForm from '../../../../components/admin/WarehouseForm';

export default function NewWarehousePage() {
  const placeholderAction = async (formData) => {
    'use server';
    console.log("Form submitted. Warehouse data:", Object.fromEntries(formData));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Add a New Warehouse</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <WarehouseForm formAction={placeholderAction} />
      </div>
    </div>
  );
}
