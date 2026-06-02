import React from "react";
import { TouchableOpacity, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { priorityColor } from "../styles/theme";

// Round, priority-tinted checkbox like Todoist's.
const Checkbox = ({ completed, priority = 4, onPress, size = 24 }) => {
  const color = priorityColor(priority);
  return (
    <TouchableOpacity
      onPress={onPress}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      style={[
        styles.box,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: color,
          backgroundColor: completed ? color : "transparent",
        },
      ]}
    >
      {completed ? (
        <Ionicons name="checkmark" size={size * 0.6} color="#fff" />
      ) : (
        <View
          style={[
            styles.fill,
            { backgroundColor: priority < 4 ? color + "22" : "transparent" },
          ]}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  box: {
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  fill: {
    width: "100%",
    height: "100%",
    borderRadius: 999,
  },
});

export default Checkbox;
