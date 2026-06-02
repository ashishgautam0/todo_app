import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, priorityColor } from "../styles/theme";

const OPTIONS = [
  { value: 1, label: "Priority 1" },
  { value: 2, label: "Priority 2" },
  { value: 3, label: "Priority 3" },
  { value: 4, label: "Priority 4 (none)" },
];

const PriorityPicker = ({ visible, value, onSelect, onClose }) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose}>
      <TouchableOpacity activeOpacity={1} style={styles.sheet}>
        <Text style={styles.heading}>Priority</Text>
        {OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={styles.row}
            onPress={() => onSelect(opt.value)}
          >
            <Ionicons name="flag" size={20} color={priorityColor(opt.value)} />
            <Text style={styles.label}>{opt.label}</Text>
            {value === opt.value && (
              <Ionicons
                name="checkmark"
                size={20}
                color={colors.primary}
                style={{ marginLeft: "auto" }}
              />
            )}
          </TouchableOpacity>
        ))}
      </TouchableOpacity>
    </TouchableOpacity>
  </Modal>
);

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 24,
  },
  sheet: { backgroundColor: colors.surface, borderRadius: 14, padding: 8 },
  heading: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    padding: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  label: { marginLeft: 12, fontSize: 15, color: colors.text },
});

export default PriorityPicker;
