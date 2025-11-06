import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useAuth } from "../context/AuthContext";

const StaffDashboard = () => {
  const { profile, signOut } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchAllTickets();
  }, []);

  const fetchAllTickets = async () => {
    const { data, error } = await supabase
      .from("tickets")
      .select(
        `
        *,
        profiles (name, email, department)
      `
      )
      .order("created_at", { ascending: false });

    if (data) setTickets(data);
  };

  const updateStatus = async (id, newStatus) => {
    await supabase
      .from("tickets")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id);

    fetchAllTickets();
  };

  const filteredTickets = tickets.filter((ticket) => {
    if (filter === "all") return true;
    return ticket.status === filter;
  });

  const getStatusColor = (status) => {
    const colors = {
      open: "bg-yellow-100 text-yellow-800",
      in_progress: "bg-blue-100 text-blue-800",
      resolved: "bg-green-100 text-green-800",
    };
    return colors[status] || colors.open;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              IT Staff Dashboard
            </h1>
            <p className="text-sm text-gray-600">Welcome, {profile?.name}</p>
          </div>
          <button
            onClick={signOut}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">All Tickets</h2>

          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded ${
                filter === "all" ? "bg-gray-800 text-white" : "bg-gray-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("open")}
              className={`px-4 py-2 rounded ${
                filter === "open" ? "bg-yellow-500 text-white" : "bg-gray-200"
              }`}
            >
              Open
            </button>
            <button
              onClick={() => setFilter("in_progress")}
              className={`px-4 py-2 rounded ${
                filter === "in_progress"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              In Progress
            </button>
            <button
              onClick={() => setFilter("resolved")}
              className={`px-4 py-2 rounded ${
                filter === "resolved"
                  ? "bg-green-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              Resolved
            </button>
          </div>
        </div>

        <div className="grid gap-4">
          {filteredTickets.map((ticket) => (
            <div key={ticket.id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {ticket.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    By {ticket.profiles?.name} ({ticket.profiles?.email}) -{" "}
                    {ticket.profiles?.department}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${getStatusColor(
                    ticket.status
                  )}`}
                >
                  {ticket.status.replace("_", " ")}
                </span>
              </div>

              <p className="text-gray-600 mb-4">{ticket.description}</p>

              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-700">
                  Priority:{" "}
                  <span
                    className={
                      ticket.priority === "high"
                        ? "text-red-600"
                        : ticket.priority === "medium"
                        ? "text-orange-600"
                        : "text-gray-600"
                    }
                  >
                    {ticket.priority.toUpperCase()}
                  </span>
                </span>

                <div className="flex gap-2">
                  {ticket.status !== "open" && (
                    <button
                      onClick={() => updateStatus(ticket.id, "open")}
                      className="px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600"
                    >
                      → Open
                    </button>
                  )}
                  {ticket.status !== "in_progress" && (
                    <button
                      onClick={() => updateStatus(ticket.id, "in_progress")}
                      className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                    >
                      → In Progress
                    </button>
                  )}
                  {ticket.status !== "resolved" && (
                    <button
                      onClick={() => updateStatus(ticket.id, "resolved")}
                      className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                    >
                      → Resolved
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTickets.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No tickets found.
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;
