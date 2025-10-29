import { useState } from "react";
import { useGetApprovedBusinessesQuery, useDeleteBusinessMutation } from "../services/BusinessAPI";

export default function ApprovedBusinesses() {
  const { data: approved = [], isLoading, error } = useGetApprovedBusinessesQuery();
  const [deleteBusiness] = useDeleteBusinessMutation();
  const [selectedCategory, setSelectedCategory] = useState(null);

  if (isLoading) return <p className="text-gray-500 text-center mt-10">Loading approved businesses...</p>;
  if (error) return <p className="text-red-500 text-center mt-10">Failed to load approved businesses.</p>;

  const grouped = approved.reduce((acc, b) => {
    if (!acc[b.category]) acc[b.category] = [];
    acc[b.category].push(b);
    return acc;
  }, {});

  const handleDelete = async (id) => {
    try {
      await deleteBusiness(id).unwrap();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  if (selectedCategory) {
    const businesses = grouped[selectedCategory];
    return (
      <div className="min-h-screen bg-gray-50 px-6 py-8">
        <button
          onClick={() => setSelectedCategory(null)}
          className="text-emerald-600 font-semibold hover:underline mb-4 flex items-center gap-1"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold text-emerald-700 mb-8">{selectedCategory}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {businesses.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden group"
            >
              {b.image ? (
                <img
                  src={b.image}
                  alt={b.name}
                  className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="h-40 bg-gray-100 flex items-center justify-center text-gray-400 italic">
                  No image
                </div>
              )}

              <div className="p-5 flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-gray-800 truncate">{b.name}</h3>
                <p className="text-sm text-gray-500">
                  <span className="font-medium text-emerald-700">Category:</span> {b.category}
                </p>
                <p className="text-sm text-gray-500">
                  <span className="font-medium text-emerald-700">Rating:</span> {b.rating ?? "N/A"}
                </p>

                <div className="flex justify-end mt-3">
                  <button
                    onClick={() => handleDelete(b.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-emerald-700 mb-10 text-center">Approved Businesses</h1>

      {Object.keys(grouped).length === 0 ? (
        <p className="text-gray-600 text-center">No approved businesses yet</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
          {Object.keys(grouped).map((category) => (
            <div
              key={category}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 p-6 w-72 text-center transition transform hover:-translate-y-1 cursor-pointer"
            >
              <h3 className="text-xl font-semibold text-emerald-700 mb-2">{category}</h3>
              <p className="text-gray-500 mb-4">
                {grouped[category].length} approved businesses
              </p>
              <button
                onClick={() => setSelectedCategory(category)}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
              >
                View Businesses
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}