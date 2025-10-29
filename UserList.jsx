import React, { useState } from "react";
import { useGetUsersQuery } from "../services/AuthAPI";

export default function UsersList() {
  const { data: users = [], isLoading, error } = useGetUsersQuery();
  const [selectedRole, setSelectedRole] = useState(null);

  if (isLoading) return <p>Loading users...</p>;
  if (error) return <p className="text-red-500">Failed to load users.</p>;

  const grouped = users.reduce((acc, user) => {
    if (!acc[user.role]) acc[user.role] = [];
    acc[user.role].push(user);
    return acc;
  }, {});

  const roles = Object.keys(grouped);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-emerald-700 mb-6 text-center">Users</h1>

      {/* Cards selection */}
      {!selectedRole && (
        <div className="flex justify-center gap-6 flex-wrap">
          {roles.map((role) => {
            const displayName =
              role === "user"
                ? "End Users"
                : role === "businessuser"
                ? "Business Users"
                : role === "admin"
                ? "Admin Users"
                : role;

            return (
              <div
                key={role}
                onClick={() => setSelectedRole(role)}
                className="cursor-pointer bg-white shadow-lg rounded-xl p-6 w-64 border border-gray-200 text-center hover:shadow-2xl transition"
              >
                <h3 className="text-xl font-semibold text-emerald-700 capitalize">
                  {displayName}
                </h3>
                <p className="text-gray-600 mt-2">{grouped[role].length} users</p>
              </div>
            );
          })}
        </div>
      )}
{/* table for roles */}
      {selectedRole && (
        <div className="mt-10">
          <button
            onClick={() => setSelectedRole(null)}
            className="mb-4 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            ← Back
          </button>

          <h3 className="text-2xl font-semibold text-emerald-700 mb-4 capitalize text-center">
            {selectedRole === "user"
              ? "End Users"
              : selectedRole === "businessuser"
              ? "Business Users"
              : selectedRole === "admin"
              ? "Admin Users"
              : selectedRole}
          </h3>

          <div className="overflow-x-auto bg-white shadow rounded-lg">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left">Username</th>
                  <th className="py-3 px-4 text-left">Email</th>
                  <th className="py-3 px-4 text-center">Businesses</th>
                
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {grouped[selectedRole].map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{user.username}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4 text-center">{user.business_count || 0}</td>

                    <td className="py-3 px-4 text-right">
                      <button className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}