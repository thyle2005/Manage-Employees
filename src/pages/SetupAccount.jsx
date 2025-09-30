import React, { useState } from "react";
import api from "../api/axios";
import { useLocation, useNavigate } from "react-router-dom";

export default function SetupAccount() {
  const loc = useLocation();
  const params = new URLSearchParams(loc.search);
  const token = params.get("token");
  const [username, setUsername] = useState("");
  const [pwd, setPwd] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/auth/finish-setup", { token, username, password: pwd });
    alert("Account set up! Login now.");
    navigate("/");
  };

  return (
    <form onSubmit={submit}>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="username"
        required
      />
      <input
        value={pwd}
        onChange={(e) => setPwd(e.target.value)}
        placeholder="password"
        type="password"
        required
      />
      <button>Set up</button>
    </form>
  );
}
