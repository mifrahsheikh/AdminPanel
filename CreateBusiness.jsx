
import { useState } from "react";
import { useCreateBusinessMutation } from "../services/BusinessAPI";

export default function CreateBusiness() {
  const [createBusiness] = useCreateBusinessMutation();
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createBusiness(form).unwrap();
      alert("Business created successfully!");
      setForm({ name: "", category: "", description: "" });
    } catch (err) {
      console.error("Creation failed:", err);
    }
  };

  return (
    <div className="flex flex-col items-center p-8">
      <h2 className="text-2xl font-bold text-emerald-700 mb-6">
        Add New Business
      </h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 w-full max-w-lg space-y-4 border border-gray-200"
      >
        <input
          type="text"
          name="name"
          placeholder="Business Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded-md"
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="w-full p-2 border rounded-md"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 border rounded-md"
        />
        <button
          type="submit"
          className="w-full py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          Create Business
        </button>
      </form>
    </div>
  );
}