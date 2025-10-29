import React, { useState, useEffect } from "react";
import {
  useApproveBusinessMutation,
  useGetPendingBusinessesQuery,
  useGetApprovedBusinessesQuery,
  useAdminDeleteBusinessMutation,
  useAdminUpdateBusinessMutation,
} from "../services/BusinessAPI";
import { useNavigate, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import UsersList from "./UserList";
import ApprovedBusinesses from "./Approved";
import CreateBusiness from "./CreateBusiness";
import Announcements from "./Announcements";
import Sidebar from "./Sidebar";

export default function AdminDashboard() {
  const [selectedTab, setSelectedTab] = useState("dashboard");
  const navigate = useNavigate();
  const { access, role } = useSelector((state) => state.auth);

  const { data: pendingBusinesses = [], isLoading, error } =
    useGetPendingBusinessesQuery();
  const { data: approvedBusinesses = [] } = useGetApprovedBusinessesQuery();

  const [approveBusiness, { isLoading: approving }] =
    useApproveBusinessMutation();

  const [adminDeleteBusiness] = useAdminDeleteBusinessMutation();
  const [adminUpdateBusiness] = useAdminUpdateBusinessMutation();

  const [businesses, setBusinesses] = useState([]);

  if (!access) return <Navigate to="/login" replace />;
  if (role !== "admin") return <Navigate to="/unauthorized" replace />;

  useEffect(() => {
    setBusinesses(pendingBusinesses);
  }, [pendingBusinesses]);
// pending businesses
  const handleApprove = async (id) => {
    try {
      await approveBusiness(id).unwrap();
      setBusinesses((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error("Approval failed:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("you sure you wanna delete this business?")) {
      try {
        await adminDeleteBusiness(id).unwrap();
        setBusinesses((prev) => prev.filter((b) => b.id !== id));
        alert("Business deleted successfully!");
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete business.");
      }
    }
  };

  const handleUpdate = async (business) => {
    const newName = prompt("Enter new name for business:", business.name);
    if (!newName || newName === business.name) return;

    const formData = new FormData();
    formData.append("name", newName);
    formData.append("category", business.category);

    try {
      await adminUpdateBusiness({ id: business.id, formData }).unwrap();
      alert("Business updated successfully!");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update business.");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const totalBusinesses =(approvedBusinesses?.length || 0) + (pendingBusinesses?.length || 0);
  const pending = pendingBusinesses?.length || 0;
  const approved = approvedBusinesses?.length || 0;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        handleLogout={handleLogout}
      />

      <main className="flex-1 p-8">
        {selectedTab === "dashboard" && (
          <>
            <h1 className="text-3xl font-bold text-emerald-700 mb-8">
              Admin Dashboard
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-gray-600">Total Businesses</h2>
                <p className="text-2xl font-bold text-emerald-600">
                  {totalBusinesses}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-gray-600">Approved Businesses</h2>
                <p className="text-2xl font-bold text-green-600">
                  {approved}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-gray-600">Pending Approvals</h2>
                <p className="text-2xl font-bold text-yellow-600">
                  {pending}
                </p>
              </div>
            </div>

            {/* pending businesses */}
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Pending Businesses
            </h2>
            {isLoading ? (
              <p className="text-gray-500">Loading pending businesses...</p>
            ) : error ? (
              <p className="text-red-500">Failed to load businesses.</p>
            ) : businesses.length === 0 ? (
              <p className="text-gray-500">No pending businesses</p>
            ) : (
              <div className="overflow-x-auto bg-white shadow rounded-lg">
                <table className="min-w-full border border-gray-200">
                  <thead className="bg-emerald-600 text-white">
                    <tr>
                      <th className="py-3 px-4 text-left">Name</th>
                      <th className="py-3 px-4 text-left">Category</th>
                      <th className="py-3 px-4 text-right"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {businesses.map((b) => (
                      <tr key={b.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">{b.name}</td>
                        <td className="py-3 px-4">{b.category}</td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => handleApprove(b.id)}
                            disabled={approving}
                            className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleUpdate(b)}
                            className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                          >
                            Update
                          </button>
                          <button
                            onClick={() => handleDelete(b.id)}
                            className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {selectedTab === "approved" && <ApprovedBusinesses />}
        {selectedTab === "users" && <UsersList />}
        {selectedTab === "create" && <CreateBusiness />}
        {selectedTab === "announcements" && <Announcements />}
      </main>
    </div>
  );
}