import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, priorityColor } from "../styles/theme";
import { formatDueDate } from "../utils/date";
import { describeRecurrence } from "../utils/recurrence";
import { useTasks } from "../context/TasksContext";
import DatePicker from "./DatePicker";
import PriorityPicker from "./PriorityPicker";
import RecurrencePicker from "./RecurrencePicker";

// Used both to create and to edit a task (or subtask). Pass `task` to edit,
// or `defaults` (e.g. { projectId, parentId }) to seed a new one.
const TaskModal = ({ visible, task, defaults = {}, onClose }) => {
  const { addTask, updateTask, projects } = useTasks();
  const isEdit = !!task;
  const isSubtask = !!(task?.parentId || defaults.parentId);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [priority, setPriority] = useState(4);
  const [recurrence, setRecurrence] = useState(null);
  const [projectId, setProjectId] = useState("inbox");

  const [showDate, setShowDate] = useState(false);
  const [showPriority, setShowPriority] = useState(false);
  const [showRecurrence, setShowRecurrence] = useState(false);
  const [showProjects, setShowProjects] = useState(false);

  // Reset the form whenever the modal opens.
  useEffect(() => {
    if (!visible) return;
    setTitle(task?.title || "");
    setDescription(task?.description || "");
    setDueDate(task?.dueDate ?? defaults.dueDate ?? null);
    setPriority(task?.priority || 4);
    setRecurrence(task?.recurrence || null);
    setProjectId(task?.projectId || defaults.projectId || "inbox");
  }, [visible]);

  const save = () => {
    if (!title.trim()) return;
    const payload = {
      title,
      description,
      dueDate,
      priority,
      recurrence,
      projectId,
      parentId: task?.parentId ?? defaults.parentId ?? null,
    };
    if (isEdit) updateTask(task.id, payload);
    else addTask(payload);
    onClose();
  };

  const currentProject =
    projects.find((p) => p.id === projectId) || projects[0];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <ScrollView keyboardShouldPersistTaps="handled">
            <TextInput
              style={styles.titleInput}
              placeholder={isSubtask ? "Subtask name" : "Task name"}
              placeholderTextColor={colors.textLight}
              value={title}
              onChangeText={setTitle}
              autoFocus
              multiline
            />
            <TextInput
              style={styles.descInput}
              placeholder="Description"
              placeholderTextColor={colors.textLight}
              value={description}
              onChangeText={setDescription}
              multiline
            />

            {/* Attribute chips */}
            <View style={styles.chipRow}>
              <Chip
                icon="calendar-outline"
                active={!!dueDate}
                color={colors.success}
                label={dueDate ? formatDueDate(dueDate) : "Date"}
                onPress={() => setShowDate(true)}
              />
              <Chip
                icon="flag-outline"
                active={priority < 4}
                color={priorityColor(priority)}
                label={priority < 4 ? `P${priority}` : "Priority"}
                onPress={() => setShowPriority(true)}
              />
              <Chip
                icon="repeat-outline"
                active={!!recurrence}
                color={colors.primary}
                label={recurrence ? "Repeats" : "Repeat"}
                onPress={() => setShowRecurrence(true)}
              />
              {!isSubtask && (
                <Chip
                  icon="folder-outline"
                  active
                  color={currentProject?.color}
                  label={currentProject?.name || "Inbox"}
                  onPress={() => setShowProjects(true)}
                />
              )}
            </View>

            {recurrence && (
              <Text style={styles.recurrenceNote}>
                <Ionicons name="repeat" size={13} color={colors.primary} />{" "}
                {describeRecurrence(recurrence)}
              </Text>
            )}

            {/* Inline project selector */}
            {showProjects && (
              <View style={styles.projectList}>
                {projects.map((p) => (
                  <TouchableOpacity
                    key={p.id}
                    style={styles.projectRow}
                    onPress={() => {
                      setProjectId(p.id);
                      setShowProjects(false);
                    }}
                  >
                    <View style={[styles.dot, { backgroundColor: p.color }]} />
                    <Text style={styles.projectName}>{p.name}</Text>
                    {projectId === p.id && (
                      <Ionicons
                        name="checkmark"
                        size={18}
                        color={colors.primary}
                        style={{ marginLeft: "auto" }}
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={save}
              disabled={!title.trim()}
              style={[styles.saveBtn, !title.trim() && styles.saveBtnDisabled]}
            >
              <Ionicons name={isEdit ? "checkmark" : "arrow-up"} size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>

      <DatePicker
        visible={showDate}
        value={dueDate}
        onSelect={(d) => {
          setDueDate(d);
          setShowDate(false);
        }}
        onClose={() => setShowDate(false)}
      />
      <PriorityPicker
        visible={showPriority}
        value={priority}
        onSelect={(p) => {
          setPriority(p);
          setShowPriority(false);
        }}
        onClose={() => setShowPriority(false)}
      />
      <RecurrencePicker
        visible={showRecurrence}
        value={recurrence}
        onSelect={(r) => {
          setRecurrence(r);
          setShowRecurrence(false);
        }}
        onClose={() => setShowRecurrence(false)}
      />
    </Modal>
  );
};

const Chip = ({ icon, label, active, color, onPress }) => (
  <TouchableOpacity
    style={[styles.chip, active && { borderColor: color }]}
    onPress={onPress}
  >
    <Ionicons name={icon} size={16} color={active ? color : colors.textMuted} />
    <Text style={[styles.chipText, active && { color }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  flex: { flex: 1, justifyContent: "flex-end" },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.4)" },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 16,
    maxHeight: "85%",
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: 12,
  },
  titleInput: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    paddingVertical: 4,
  },
  descInput: {
    fontSize: 15,
    color: colors.text,
    paddingVertical: 4,
    marginBottom: 12,
  },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 7,
    paddingHorizontal: 11,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipText: { fontSize: 13, color: colors.textMuted },
  recurrenceNote: { marginTop: 10, color: colors.primary, fontSize: 13 },
  projectList: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
  },
  projectRow: { flexDirection: "row", alignItems: "center", paddingVertical: 12 },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  projectName: { fontSize: 15, color: colors.text },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cancelBtn: { paddingVertical: 8, paddingHorizontal: 4 },
  cancelText: { color: colors.textMuted, fontSize: 15 },
  saveBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  saveBtnDisabled: { backgroundColor: colors.textLight },
});

export default TaskModal;
