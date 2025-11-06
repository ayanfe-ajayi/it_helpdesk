import React from "react";

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center text-indigo-600 mb-2">
          IT Helpdesk
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Submit and track your IT support tickets
        </p>

        <div className="space-y-4">
          <button
            onClick={() => onNavigate("user-login")}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
          >
            User Login / Sign Up
          </button>

          <button
            onClick={() => onNavigate("staff-login")}
            className="w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition font-semibold"
          >
            IT Staff Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
