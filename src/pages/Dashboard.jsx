import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function EmployeeList() {
  const [emps, setEmps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newEmp, setNewEmp] = useState({
    name: "",
    email: "",
    role: "",
    status: "Active",
  });

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await api.get("/employees");
      if (res.data && res.data.length > 0) {
        setEmps(res.data);
      } else throw new Error("Empty");
    } catch {
      console.warn("API fail, dùng mock data");
      setEmps([
        {
          id: 1,
          name: "Employee 1",
          email: "123@gmail.com",
          role: "Nhân viên",
          status: "Active",
        },
        {
          id: 2,
          name: "Employee 2",
          email: "123@gmail.com",
          role: "Admin",
          status: "Active",
        },
        {
          id: 3,
          name: "Employee 3",
          email: "123@gmail.com",
          role: "Nhân viên",
          status: "Active",
        },
        {
          id: 4,
          name: "Employee 4",
          email: "123@gmail.com",
          role: "Nhân viên",
          status: "Active",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const remove = (id) => {
    if (!window.confirm("Bạn chắc muốn xoá?")) return;
    setEmps((prev) => prev.filter((e) => e.id !== id));
  };

  const edit = (id) => {
    const emp = emps.find((e) => e.id === id);
    const newName = window.prompt("Tên mới:", emp.name);
    if (newName) {
      setEmps((prev) =>
        prev.map((e) => (e.id === id ? { ...e, name: newName } : e))
      );
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const newId = emps.length ? Math.max(...emps.map((e) => e.id)) + 1 : 1;
    setEmps([...emps, { id: newId, ...newEmp }]);
    setNewEmp({ name: "", email: "", role: "", status: "Active" });
    setShowForm(false);
  };

  return (
    <div className="min-h-screen flex bg-gray-100 font-sans">
      {/* Sidebar
      <aside className="w-60 bg-blue-800 text-white flex flex-col">
        <div className="p-6 font-bold text-xl border-b border-blue-700">
          Dashboard
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block px-3 py-2 rounded bg-blue-600">
            Manage Employee
          </a>
          <a href="#" className="block px-3 py-2 rounded hover:bg-blue-600">
            Manage Task
          </a>
          <a href="#" className="block px-3 py-2 rounded hover:bg-blue-600">
            Message
          </a>
        </nav>
      </aside> */}

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-800">Manage Employee</h2>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Filter..."
              className="border rounded px-3 py-1"
            />
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              + Create Employee
            </button>
          </div>
        </div>

        {/* Add Form */}
        {showForm && (
          <form
            onSubmit={handleAdd}
            className="mb-6 bg-white p-4 rounded shadow"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Name"
                value={newEmp.name}
                onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
                className="border p-2 rounded"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={newEmp.email}
                onChange={(e) =>
                  setNewEmp({ ...newEmp, email: e.target.value })
                }
                className="border p-2 rounded"
                required
              />
              <select
                value={newEmp.role}
                onChange={(e) => setNewEmp({ ...newEmp, role: e.target.value })}
                className="border p-2 rounded"
                required
              >
                <option value="">-- Vai trò --</option>
                <option value="Nhân viên">Nhân viên</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </form>
        )}

        {/* Employee Table */}
        <div className="bg-white shadow rounded overflow-hidden">
          {loading ? (
            <p className="p-4">Loading...</p>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3">Employee Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {emps.map((e) => (
                  <tr key={e.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{e.name}</td>
                    <td className="p-3">{e.email}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 text-sm rounded bg-green-100 text-green-700">
                        {e.status}
                      </span>
                    </td>
                    <td className="p-3 text-center space-x-2">
                      <button
                        onClick={() => edit(e.id)}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => remove(e.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {emps.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-gray-500">
                      Không có nhân viên nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
