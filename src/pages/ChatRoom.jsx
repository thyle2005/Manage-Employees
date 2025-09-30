import React, { useContext, useEffect, useState, useRef } from "react";
import SocketContext from "../context/SocketContext";

export default function ChatRoom({ employeeId }) {
  const { socket } = useContext(SocketContext);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    socket.emit("joinRoom", { room: `user_${employeeId}` });

    socket.on("message", (m) => setMessages((prev) => [...prev, m]));

    return () => {
      socket.off("message");
      socket.emit("leaveRoom", { room: `user_${employeeId}` });
    };
  }, [socket, employeeId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!text.trim()) return;
    socket.emit("sendMessage", { to: employeeId, text });
    setMessages((prev) => [...prev, { from: "me", text }]);
    setText("");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      {/* <div className="w-1/4 bg-blue-900 text-white flex flex-col">
        <div className="p-4 text-xl font-bold border-b border-blue-700">
          Dashboard
        </div>
        <nav className="flex flex-col space-y-2 p-4 text-sm">
          <button className="text-left hover:bg-blue-700 rounded p-2">
            Manage Employee
          </button>
          <button className="text-left hover:bg-blue-700 rounded p-2">
            Manage Task
          </button>
          <button className="text-left bg-blue-700 rounded p-2">
            Message
          </button>
        </nav>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <h3 className="text-sm font-semibold mb-2">All Messages</h3>
          <div className="flex items-center space-x-3 p-3 bg-blue-800 rounded-lg cursor-pointer hover:bg-blue-700">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
              👤
            </div>
            <div>
              <p className="font-semibold">Employee 1</p>
              <p className="text-xs text-blue-200">Hello</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-blue-800 rounded-lg cursor-pointer hover:bg-blue-700">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
              👤
            </div>
            <div>
              <p className="font-semibold">Employee 2</p>
              <p className="text-xs text-blue-200">How are you?</p>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Chat */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-4 bg-blue-900 text-white font-semibold border-b border-blue-700">
          Chat with Employee {employeeId}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-gray-50">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.from === "me" ? "justify-end" : "justify-start"
              }`}
            >
              {m.from !== "me" && (
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mr-2">
                  👤
                </div>
              )}
              <div
                className={`px-4 py-2 rounded-2xl max-w-xs break-words shadow ${
                  m.from === "me"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-white text-gray-800 border rounded-bl-none"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t flex items-center space-x-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Reply message..."
            className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={send}
            className="px-4 py-2 bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-700 transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
