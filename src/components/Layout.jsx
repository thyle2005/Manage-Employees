import React, { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { GetData } from "../api/GetRequest";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const getDataDemo = async () => {
      const data = await GetData();
      console.log("data", data);
    };
    getDataDemo();
  }, []);
  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-60 bg-blue-800 text-white flex flex-col">
        <div className="p-6 font-bold text-xl border-b border-blue-700">
          Dashboard
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {/* Manage Employee */}
          <Link
            to="/app/dashboard"
            className={`block px-3 py-2 rounded ${
              pathname === "/app/dashboard"
                ? "bg-blue-600"
                : "hover:bg-blue-600"
            }`}
          >
            Manage Employee
          </Link>

          {/* Manage Tasks */}
          <Link
            to="/app/tasks"
            className={`block px-3 py-2 rounded ${
              pathname.startsWith("/app/tasks")
                ? "bg-blue-600"
                : "hover:bg-blue-600"
            }`}
          >
            Manage Tasks
          </Link>

          {/* Message */}
          <Link
            to="/app/chat"
            className={`block px-3 py-2 rounded ${
              pathname.startsWith("/app/chat")
                ? "bg-blue-600"
                : "hover:bg-blue-600"
            }`}
          >
            Message
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
