import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

// Bật/tắt auth check bằng flag
const ENABLE_AUTH = false; // đổi thành true để bật lại bảo vệ route

export default function PrivateRoute({ children, roles }) {
  const { state } = useContext(AuthContext);

  // Nếu đang test UI -> bỏ qua check login
  if (!ENABLE_AUTH) {
    return children;
  }

  // Check token
  if (!state.token) return <Navigate to="/" replace />;

  // Check role
  if (roles && !roles.includes(state.role)) return <Navigate to="/" replace />;

  return children;
}
