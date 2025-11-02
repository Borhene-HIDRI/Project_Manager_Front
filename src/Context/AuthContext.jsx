import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser } from "../Services/UserService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
    const loadUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setUser(null);
          setLoading(false);
          return;
        }

        const data = await getCurrentUser();
        setUser(data);
      } catch (error) {
        console.error("Error loading user:", error);
        localStorage.removeItem("token"); // if invalid token
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loadUser,loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
