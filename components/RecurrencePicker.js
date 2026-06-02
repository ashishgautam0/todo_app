import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/theme";
import { FREQS, defaultRecurrence, describeRecurrence } from "../utils/recurrence";
import { shortWeekday } from "../utils/date";

const FREQ_LABELS = {
  daily: "Day",
  weekly: "Week",
  monthly: "Month",
  yearly: "Year",
};

// Structured recurrence editor — picks frequency, interval and (for weekly)
// the weekdays. No natural-language input.
const RecurrencePicker = ({ visible, value, onSelect, onClose }) => {
  const [rule, setRule] = useState(value || defaultRecurrence("daily"));

  useEffect(() => {
    if (visible) setRule(value || defaultRecurrence("daily"));
  }, [visible]);

  const setFreq = (freq) => {
    setRule((r) => ({
      ...r,
      freq,
      weekdays: freq === "weekly" ? r.weekdays.length ? r.weekdays : [new Date().getDay()] : [],
    }));
  };

  const setInterval = (text) => {
    const n = parseInt(text.replace(/[^0-9]/g, ""), 10);
    setRule((r) => ({ ...r, interval: isNaN(n) ? "" : n }));
  };

  const toggleWeekday = (d) => {
    setRule((r) => {
      const has = r.weekdays.includes(d);
      const weekdays = has
        ? r.weekdays.filter((x) => x !== d)
        : [...r.weekdays, d];
      return { ...r, weekdays: weekdays.length ? weekdays : r.weekdays };
    });
  };

  const confirm = () => {
    const interval = Math.max(1, parseInt(rule.interval, 10) || 1);
    onSelect({ ...rule, interval });
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose}>
        <TouchableOpacity activeOpacity={1} style={styles.sheet}>
          <Text style={styles.heading}>Repeat</Text>

          {/* Frequency selector */}
          <View style={styles.freqRow}>
            {FREQS.map((f) => (
              <TouchableOpacity
                key={f}
                style={[styles.freqChip, rule.freq === f && styles.freqChipActive]}
                onPress={() => setFreq(f)}
              >
                <Text
                  style={[
                    styles.freqChipText,
                    rule.freq === f && styles.freqChipTextActive,
                  ]}
                >
                  {FREQ_LABELS[f]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Interval */}
          <View style={styles.intervalRow}>
            <Text style={styles.intervalLabel}>Every</Text>
            <TextInput
              style={styles.intervalInput}
              keyboardType="number-pad"
              value={String(rule.interval)}
              onChangeText={setInterval}
              maxLength={3}
            />
            <Text style={styles.intervalLabel}>
              {FREQ_LABELS[rule.freq].toLowerCase()}
              {(parseInt(rule.interval, 10) || 1) > 1 ? "s" : ""}
            </Text>
          </View>

          {/* Weekday picker (weekly only) */}
          {rule.freq === "weekly" && (
            <View style={styles.weekdayRow}>
              {[0, 1, 2, 3, 4, 5, 6].map((d) => {
                const active = rule.weekdays.includes(d);
                return (
                  <TouchableOpacity
                    key={d}
                    style={[styles.weekday, active && styles.weekdayActive]}
                    onPress={() => toggleWeekday(d)}
                  >
                    <Text
                      style={[
                        styles.weekdayText,
                        active && styles.weekdayTextActive,
                      ]}
                    >
                      {shortWeekday(d).slice(0, 1)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          <Text style={styles.preview}>{describeRecurrence({
            ...rule,
            interval: Math.max(1, parseInt(rule.interval, 10) || 1),
          })}</Text>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionBtn} onPress={() => onSelect(null)}>
              <Text style={styles.clearText}>No repeat</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.confirmBtn]}
              onPress={confirm}
            >
              <Ionicons name="checkmark" size={18} color="#fff" />
              <Text style={styles.confirmText}>Set</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  sheet: { backgroundColor: colors.surface, borderRadius: 14, padding: 16 },
  heading: { fontSize: 18, fontWeight: "700", color: colors.text, marginBottom: 14 },
  freqRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  freqChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
  },
  freqChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  freqChipText: { color: colors.text, fontSize: 13, fontWeight: "600" },
  freqChipTextActive: { color: "#fff" },
  intervalRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  intervalLabel: { fontSize: 15, color: colors.text },
  intervalInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minWidth: 56,
    textAlign: "center",
    fontSize: 16,
    color: colors.text,
  },
  weekdayRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  weekday: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  weekdayActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  weekdayText: { color: colors.text, fontWeight: "600" },
  weekdayTextActive: { color: "#fff" },
  preview: {
    textAlign: "center",
    color: colors.textMuted,
    marginBottom: 16,
    fontSize: 14,
  },
  actions: { flexDirection: "row", gap: 12 },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  clearText: { color: colors.textMuted, fontSize: 15 },
  confirmBtn: { backgroundColor: colors.primary },
  confirmText: { color: "#fff", fontSize: 15, fontWeight: "600" },
});

export default RecurrencePicker;
