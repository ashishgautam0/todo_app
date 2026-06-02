import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/theme";
import TaskItem from "./TaskItem";
import TaskModal from "./TaskModal";

const hit = { top: 8, bottom: 8, left: 8, right: 8 };

// Shared scaffold for every task-listing screen: header, list, empty state,
// floating add button and the create/edit/subtask modal.
const TaskListView = ({
  title,
  subtitle,
  tasks,
  emptyIcon = "checkmark-done-circle-outline",
  emptyText = "Nothing here yet.",
  newTaskDefaults = {},
  showAdd = true,
  flat = false,
  onBack,
  ListHeader,
}) => {
  const [modal, setModal] = useState(null); // { task } | { defaults } | null

  const openNew = () => setModal({ defaults: newTaskDefaults });
  const openEdit = (task) => setModal({ task });
  const openSubtask = (parent) =>
    setModal({
      defaults: { parentId: parent.id, projectId: parent.projectId },
    });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {!!onBack && (
          <TouchableOpacity onPress={onBack} style={styles.back} hitSlop={hit}>
            <Ionicons name="chevron-back" size={22} color={colors.primary} />
            <Text style={styles.backText}>Projects</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={ListHeader}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onEdit={openEdit}
            onAddSubtask={openSubtask}
            renderSubtasks={!flat}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name={emptyIcon} size={56} color={colors.border} />
            <Text style={styles.emptyText}>{emptyText}</Text>
          </View>
        }
        contentContainerStyle={tasks.length ? null : styles.emptyContainer}
      />

      {showAdd && (
        <TouchableOpacity style={styles.fab} onPress={openNew} activeOpacity={0.8}>
          <Ionicons name="add" size={30} color="#fff" />
        </TouchableOpacity>
      )}

      <TaskModal
        visible={!!modal}
        task={modal?.task}
        defaults={modal?.defaults || {}}
        onClose={() => setModal(null)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  back: { flexDirection: "row", alignItems: "center", marginBottom: 4, marginLeft: -4 },
  backText: { color: colors.primary, fontSize: 15 },
  title: { fontSize: 26, fontWeight: "800", color: colors.text },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  empty: { alignItems: "center", paddingTop: 40 },
  emptyContainer: { flexGrow: 1, justifyContent: "center" },
  emptyText: { color: colors.textMuted, marginTop: 12, fontSize: 15 },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});

export default TaskListView;
