import React, { useState, useContext } from "react";
import api from "../api/axios";
import { useLocation, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

export default function VerifyCode() {
  const loc = useLocation();
  const phone = loc.state?.phone || "";
  const [code, setCode] = useState("");
  const { dispatch } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/verify-code", { phone, code });
      const { token, user } = res.data;
      dispatch({ type: "LOGIN", payload: { token, user, role: user.role } });
      localStorage.setItem("phone", phone);
      alert("Login success!");
      navigate("/dashboard");
    } catch (err) {
      alert(err?.response?.data?.message || "Code không hợp lệ");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-blue-900 mb-3 text-center">
          Nhập mã xác thực
        </h2>
        <p className="text-gray-600 text-center mb-6">
          Đã gửi mã tới:{" "}
          <span className="font-semibold text-blue-700">{phone}</span>
        </p>
        <form onSubmit={submit} className="space-y-4">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Nhập 6 số"
            required
            maxLength={6}
            className="w-full p-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
          />
          <button
            type="submit"
            className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md"
          >
            Xác nhận
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-500">
          Không nhận được mã?{" "}
          <button
            type="button"
            className="text-blue-700 font-semibold hover:underline"
            onClick={() => alert("Chức năng gửi lại mã chưa được implement.")}
          >
            Gửi lại
          </button>
        </div>
      </div>
    </div>
  );
}
