import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useAuth } from "../context/AuthContext";
import TicketModal from "../components/TicketModal";

const UserDashboard = () => {
  const { profile, signOut } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    const { data, error } = await supabase
      .from("tickets")
      .select("*")
      .eq("user_id", profile.id)
      .order("created_at", { ascending: false });

    if (data) setTickets(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      await supabase.from("tickets").delete().eq("id", id);
      fetchTickets();
    }
  };

  const handleEdit = (ticket) => {
    setEditingTicket(ticket);
    setShowModal(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      open: "bg-yellow-100 text-yellow-800",
      in_progress: "bg-blue-100 text-blue-800",
      resolved: "bg-green-100 text-green-800",
    };
    return colors[status] || colors.open;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: "text-gray-600",
      medium: "text-orange-600",
      high: "text-red-600",
    };
    return colors[priority] || colors.low;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-indigo-600">IT Helpdesk</h1>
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
          <h2 className="text-3xl font-bold text-gray-800">My Tickets</h2>
          <button
            onClick={() => {
              setEditingTicket(null);
              setShowModal(true);
            }}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
          >
            + New Ticket
          </button>
        </div>

        <div className="grid gap-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-800">
                  {ticket.title}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(ticket)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ticket.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <p className="text-gray-600 mb-4">{ticket.description}</p>

              <div className="flex gap-4 text-sm">
                <span
                  className={`px-3 py-1 rounded-full ${getStatusColor(
                    ticket.status
                  )}`}
                >
                  {ticket.status.replace("_", " ")}
                </span>
                <span
                  className={`font-semibold ${getPriorityColor(
                    ticket.priority
                  )}`}
                >
                  {ticket.priority.toUpperCase()} Priority
                </span>
              </div>
            </div>
          ))}
        </div>

        {tickets.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No tickets yet. Create your first ticket!
          </div>
        )}
      </div>

      {showModal && (
        <TicketModal
          ticket={editingTicket}
          onClose={() => {
            setShowModal(false);
            setEditingTicket(null);
          }}
          onSave={() => {
            fetchTickets();
            setShowModal(false);
            setEditingTicket(null);
          }}
        />
      )}
    </div>
  );
};

export default UserDashboard;
