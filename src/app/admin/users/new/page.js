import UserForm from '../../../../components/admin/UserForm';
// import { addUser } from '../../_actions'; // This will be created later

export default function NewUserPage() {
  // A placeholder action. The real action will be implemented later.
  const placeholderAction = async (formData) => {
    'use server';
    console.log("Form submitted. User data:", Object.fromEntries(formData));
    // In the future, this will call the actual addUser server action.
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Add a New User</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <UserForm formAction={placeholderAction} />
      </div>
    </div>
  );
}
