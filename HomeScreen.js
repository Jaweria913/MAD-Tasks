import React, { useContext } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function HomeScreen({ navigation }) {
  const { user } = useContext(AuthContext);

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* PROFILE SECTION */}
      <View
        style={{
          alignItems: "center",
          marginTop: 30,
          marginBottom: 30,
        }}
      >
        {/* PROFILE IMAGE */}
        {user?.imageUrl ? (
          <Image
            source={{ uri: user.imageUrl }}
            style={{
              width: 90,
              height: 90,
              borderRadius: 45,
            }}
          />
        ) : (
          <View
            style={{
              width: 90,
              height: 90,
              borderRadius: 45,
              backgroundColor: "#3498db",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 35, color: "#fff" }}>👨‍🎓</Text>
          </View>
        )}

        {/* NAME */}
        <Text style={{ fontSize: 20, marginTop: 10 }}>
          {user?.name || "Student"}
        </Text>

        {/* SAP ID */}
        <Text>SAP ID: {user?.sapId || "SP12345"}</Text>

        {/* EMAIL */}
        <Text>{user?.email || "student@email.com"}</Text>
      </View>

      {/* BUTTON: COURSES */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Courses")}
        style={{
          backgroundColor: "#2e86de",
          padding: 12,
          marginBottom: 10,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          View Courses
        </Text>
      </TouchableOpacity>

      {/* BUTTON: EDIT PROFILE */}
      <TouchableOpacity
        onPress={() => navigation.navigate("EditProfile")}
        style={{
          backgroundColor: "#8e44ad",
          padding: 12,
          marginBottom: 10,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Edit Profile
        </Text>
      </TouchableOpacity>

      {/* BUTTON: SETTINGS */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Settings")}
        style={{
          backgroundColor: "#27ae60",
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Settings
        </Text>
      </TouchableOpacity>
    </View>
  );
}