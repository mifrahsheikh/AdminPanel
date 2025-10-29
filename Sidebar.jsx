import React from "react";

export default function Sidebar({ selectedTab, setSelectedTab, handleLogout }) {
  return (
    <aside className="w-72 bg-emerald-800 text-white p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
      <ul className="space-y-4">
        {[
          { id: "dashboard", label: "Dashboard" },
          { id: "users", label: "Users" },
          { id: "approved", label: "Approved Businesses" },
          { id: "create", label: "Create Business" },
          { id: "announcements", label: "Announcements" },
        ].map((item) => (
          <li key={item.id}>
            <button
              onClick={() => setSelectedTab(item.id)}
              className={`block w-full text-left p-2 rounded-lg ${
                selectedTab === item.id ? "bg-emerald-600" : "hover:bg-emerald-700"
              }`}
            >
              {item.label}
            </button>
          </li>
        ))}

        <li>
          <button
            onClick={handleLogout}
            className="block w-[30%] text-left p-2 rounded-lg bg-red-600 hover:bg-red-700 mt-90"
          >
            Logout
          </button>
        </li>
      </ul>
    </aside>
  );
}