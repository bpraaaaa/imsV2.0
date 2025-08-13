import { createContext, useContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {

  const [userData, setUserData] = useState(() => {
    const storedUser = localStorage.getItem("userData");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [logged, setLogged] = useState(() => {
    const storedUser = localStorage.getItem("logged");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    if (userData) {
      localStorage.setItem("userData", JSON.stringify(userData));
    } else {
      localStorage.removeItem("userData");
    }
  }, [userData]);

  useEffect(() => {
    if (logged) {
      localStorage.setItem("logged", JSON.stringify(logged));
    } else {
      localStorage.removeItem("logged");
    }
  }, [logged]);

  return (
    <UserContext.Provider value={{ userData, setUserData, logged, setLogged }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
