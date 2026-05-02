import React, { useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

export default function EditProfileScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const { user, updateUser } = useContext(AuthContext);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [imageUrl, setImageUrl] = useState(user?.imageUrl || "");

  // ✅ SAVE PROFILE FUNCTION
  const handleSave = async () => {
    const updatedData = {
      name,
      email,
      imageUrl,
    };

    await updateUser(updatedData);

    Alert.alert("Success", "Profile Updated Successfully ✅");

    navigation.goBack(); // return to Home
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: theme === "dark" ? "#000" : "#fff",
      }}
    >
      <Text
        style={{
          fontSize: 22,
          marginBottom: 20,
          color: theme === "dark" ? "#fff" : "#000",
        }}
      >
        Edit Profile
      </Text>

      {/* NAME */}
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter Name"
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderColor: "#ccc",
        }}
      />

      {/* EMAIL */}
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Enter Email"
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderColor: "#ccc",
        }}
      />

      {/* 🧑 PROFILE IMAGE URL (IMPORTANT ADDITION) */}
      <TextInput
        value={imageUrl}
        onChangeText={setImageUrl}
        placeholder="Profile Image URL"
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20,
          borderColor: "#ccc",
        }}
      />

      {/* SAVE BUTTON */}
      <TouchableOpacity
        onPress={handleSave}
        style={{
          backgroundColor: "#2e86de",
          padding: 12,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Save Changes
        </Text>
      </TouchableOpacity>
    </View>
  );
}