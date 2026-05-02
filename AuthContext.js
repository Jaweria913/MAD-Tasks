import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // LOAD USER ON START
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const data = await AsyncStorage.getItem("user");
      if (data) {
        setUser(JSON.parse(data));
      }
    } catch (e) {
      console.log("Load user error:", e);
    }
    setLoading(false);
  };

  // LOGIN
  const login = async (email, password) => {
    const dummyUser = {
      name: "Student",
      email: email,
      sapId: "SP12345",
      semester: "5",
      imageUrl: "",
    };

    setUser(dummyUser);
    await AsyncStorage.setItem("user", JSON.stringify(dummyUser));
  };

  // UPDATE PROFILE (IMPORTANT FOR EDIT PROFILE)
  const updateUser = async (updatedData) => {
    try {
      const updated = { ...user, ...updatedData };

      setUser(updated);
      await AsyncStorage.setItem("user", JSON.stringify(updated));
    } catch (e) {
      console.log("Update user error:", e);
    }
  };

  // LOGOUT
  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};