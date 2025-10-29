import React, { useState } from "react";
import { useSelector } from "react-redux";
import {
  useGetAnnouncementsQuery,
  useAddAnnouncementMutation,
} from "../services/BusinessAPI";

export default function Announcements() {
  const { data: announcements = [], isLoading, error } = useGetAnnouncementsQuery();
  const { role } = useSelector((state) => state.auth);
  const [text, setText] = useState("");
  const [addAnnouncement] = useAddAnnouncementMutation();
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      await addAnnouncement({ text }).unwrap();
      setMessage("Announcement added successfully!");
      setText("");
    } catch (err) {
      console.error("Error adding announcement:", err);
      setMessage("Failed to add announcement.");
    }
  };

  if (isLoading) return <p className="text-gray-500">Loading announcements...</p>;
  if (error) return <p className="text-red-500">Failed to load announcements.</p>;

  return (
    <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 mb-6 rounded">
      <h2 className="font-semibold text-emerald-800 mb-2">Announcements</h2>
      {role === "admin" && (
        <form onSubmit={handleSubmit} className="mb-4">
          <textarea
            className="w-full border p-2 rounded mb-2"
            placeholder="Write a new announcement..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
          >
            Post Announcement
          </button>
          {message && <p className="text-sm mt-2 text-gray-700">{message}</p>}
        </form>
      )}
      {announcements.length > 0 ? (
        announcements.map((a) => (
          <p key={a.id} className="text-gray-700 mt-2">
            {a.text} <br />
            <span className="text-xs text-gray-500">
              {new Date(a.created_at).toLocaleString()}
            </span>
          </p>
        ))
      ) : (
        <p className="text-gray-500 mt-2">No announcements available.</p>
      )}
    </div>
  );
}