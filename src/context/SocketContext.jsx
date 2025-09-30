import React, { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import AuthContext from "./AuthContext";

const SocketContext = createContext();

export function SocketProvider({ children }) {
  const { state } = useContext(AuthContext);
  const [socket, setSocket] = useState(null);
    
  useEffect(() => {
    if (!state.token) {
      setSocket((prevSocket) => {
        if (prevSocket) prevSocket.disconnect();
        return null;
      });
      return;
    }
  
    const s = io(process.env.REACT_APP_SOCKET_URL || "http://localhost:3000", {
      auth: { token: state.token },
    });
    setSocket(s);
  
    return () => {
      s.disconnect();
    };
  }, [state.token]);
  
  

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
}

export default SocketContext;
