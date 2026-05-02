import React from "react";
import { View, Text } from "react-native";

export default function CourseDetailsScreen({ route }) {
  const { course } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        {course.name}
      </Text>

      <Text style={{ marginTop: 10 }}>⏰ {course.time}</Text>
    </View>
  );
}