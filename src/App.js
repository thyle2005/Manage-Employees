// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { SocketProvider } from "./context/SocketContext";

// === Components ===
import Layout from "./components/Layout";
import PrivateRoute from "./components/PrivateRoute";

// === Pages ===
import LoginPhone from "./pages/LoginPhone";
import VerifyCode from "./pages/VerifyCode";
import Dashboard from "./pages/Dashboard";
import SetupAccount from "./pages/SetupAccount";
import ChatRoom from "./pages/ChatRoom";
// import TaskList from "./pages/TaskList";

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<LoginPhone />} />
            <Route path="/verify" element={<VerifyCode />} />

            {/* Dev testing route
            <Route path="/test-dashboard" element={<Dashboard />} /> */}

            {/* Layout with nested private routes */}
            <Route
              path="/app"
              element={
                <PrivateRoute roles={["user", "admin"]}>
                  <Layout />
                </PrivateRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route
                path="dashboard"
                element={
                  <PrivateRoute roles={["user", "admin"]}>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="chat"
                element={
                  <PrivateRoute roles={["user", "admin"]}>
                    <ChatRoom employeeId={1} />
                  </PrivateRoute>
                }
              />
              {/* <Route
                path="tasks"
                element={
                  <PrivateRoute roles={["user", "admin"]}>
                    <TaskList />
                  </PrivateRoute>
                }
              /> */}
              <Route
                path="setup"
                element={
                  <PrivateRoute roles={["admin"]}>
                    <SetupAccount />
                  </PrivateRoute>
                }
              />
              <Route
                path="dashboard"
                element={
                  <PrivateRoute roles={["user", "admin"]}>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<h1>404 - Not Found</h1>} />
          </Routes>
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}
