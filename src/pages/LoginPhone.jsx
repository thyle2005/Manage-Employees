import React, { useState} from "react";
// import React, { useState, useContext } from "react";

import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function LoginPhone() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/request-code", { phone });
      // backend should respond 200 if SMS request queued
      alert("Access code sent to your phone (or in dev, check backend).");
      navigate("/verify", { state: { phone } });
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Lỗi khi gửi access code");
    } finally {
      setLoading(false);
    }
  };
  ;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 font-sans">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-800 text-center mb-6">
          Đăng nhập bằng Số điện thoại
        </h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Số điện thoại
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+84901234567"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition"
            />
          </div>

          <button
            className="w-full py-3 bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition disabled:opacity-70"
            disabled={loading}
          >
            {loading ? "Đang gửi..." : "Gửi Access Code"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600 text-sm">
          Bằng cách đăng nhập, bạn đồng ý với{" "}
          <span className="text-blue-700 font-medium hover:underline cursor-pointer">
            Điều khoản & Chính sách
          </span>
        </p>
      </div>
    </div>
  );
}
