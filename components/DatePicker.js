import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/theme";
import {
  addDays,
  isSameDay,
  monthName,
  shortWeekday,
  startOfDay,
} from "../utils/date";

// A self-contained calendar picker with quick-pick shortcuts. No native deps.
const DatePicker = ({ visible, value, onSelect, onClose }) => {
  const initial = value ? new Date(value) : new Date();
  const [view, setView] = useState(
    new Date(initial.getFullYear(), initial.getMonth(), 1)
  );

  const today = startOfDay(new Date());
  const quickPicks = [
    { label: "Today", icon: "today-outline", date: today },
    { label: "Tomorrow", icon: "sunny-outline", date: addDays(today, 1) },
    {
      label: "Next week",
      icon: "arrow-forward-outline",
      date: addDays(today, 7),
    },
    { label: "No date", icon: "close-circle-outline", date: null },
  ];

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const changeMonth = (delta) =>
    setView(new Date(year, month + delta, 1));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity activeOpacity={1} style={styles.sheet}>
          <Text style={styles.heading}>Due date</Text>

          {/* Quick picks */}
          <View style={styles.quickRow}>
            {quickPicks.map((q) => (
              <TouchableOpacity
                key={q.label}
                style={styles.quick}
                onPress={() => onSelect(q.date ? q.date.toISOString() : null)}
              >
                <Ionicons name={q.icon} size={20} color={colors.primary} />
                <Text style={styles.quickText}>{q.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Month navigation */}
          <View style={styles.monthRow}>
            <TouchableOpacity onPress={() => changeMonth(-1)} hitSlop={hit}>
              <Ionicons name="chevron-back" size={22} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.monthLabel}>
              {monthName(month)} {year}
            </Text>
            <TouchableOpacity onPress={() => changeMonth(1)} hitSlop={hit}>
              <Ionicons name="chevron-forward" size={22} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Weekday headers */}
          <View style={styles.weekHeader}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <Text key={i} style={styles.weekHeaderCell}>
                {shortWeekday(i)}
              </Text>
            ))}
          </View>

          {/* Day grid */}
          <ScrollView style={{ maxHeight: 260 }}>
            <View style={styles.grid}>
              {cells.map((date, idx) => {
                if (!date)
                  return <View key={idx} style={styles.dayCell} />;
                const selected = value && isSameDay(date, value);
                const isToday = isSameDay(date, today);
                const past = startOfDay(date).getTime() < today.getTime();
                return (
                  <TouchableOpacity
                    key={idx}
                    style={styles.dayCell}
                    onPress={() => onSelect(date.toISOString())}
                  >
                    <View
                      style={[
                        styles.dayInner,
                        selected && styles.daySelected,
                        isToday && !selected && styles.dayToday,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          past && styles.dayPast,
                          selected && styles.daySelectedText,
                          isToday && !selected && styles.dayTodayText,
                        ]}
                      >
                        {date.getDate()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.cancel} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const hit = { top: 10, bottom: 10, left: 10, right: 10 };

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  sheet: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 12,
  },
  quickRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  quick: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickText: { marginLeft: 6, color: colors.text, fontSize: 13 },
  monthRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  monthLabel: { fontSize: 16, fontWeight: "600", color: colors.text },
  weekHeader: { flexDirection: "row" },
  weekHeaderCell: {
    flex: 1,
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 12,
    paddingVertical: 4,
  },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  dayInner: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  daySelected: { backgroundColor: colors.primary },
  daySelectedText: { color: "#fff", fontWeight: "700" },
  dayToday: { borderWidth: 1, borderColor: colors.primary },
  dayTodayText: { color: colors.primary, fontWeight: "700" },
  dayText: { color: colors.text, fontSize: 14 },
  dayPast: { color: colors.textLight },
  cancel: { alignItems: "center", paddingVertical: 12, marginTop: 4 },
  cancelText: { color: colors.textMuted, fontSize: 15 },
});

export default DatePicker;
