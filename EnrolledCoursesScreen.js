import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { ThemeContext } from "../context/ThemeContext";

export default function EnrolledCoursesScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  const courses = [
    { id: "1", name: "Mobile App Development", time: "08:00 - 09:30 AM" },
    { id: "2", name: "Data Structures", time: "09:30 - 11:00 AM" },
    { id: "3", name: "Database Systems", time: "11:00 - 12:30 PM" },
    { id: "4", name: "Operating Systems", time: "12:30 - 02:00 PM" },
    { id: "5", name: "Software Engineering", time: "02:00 - 03:30 PM" },
    { id: "6", name: "Computer Networks", time: "03:30 - 05:00 PM" },
    { id: "7", name: "Artificial Intelligence", time: "05:00 - 06:30 PM" },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={{
        backgroundColor: theme === "dark" ? "#1e1e1e" : "#fff",
        padding: 15,
        marginBottom: 10,
        borderRadius: 12,
        elevation: 3,
      }}
    >
      {/* COURSE NAME */}
      <Text style={{ fontSize: 16, fontWeight: "bold" }}>
        📚 {item.name}
      </Text>

      {/* TIMING (THIS WAS MISSING) */}
      <Text style={{ marginTop: 5 }}>
        ⏰ {item.time}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View
      style={{
        flex: 1,
        padding: 15,
        backgroundColor: theme === "dark" ? "#000" : "#f5f5f5",
      }}
    >
      <StatusBar />

      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}