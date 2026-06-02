import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/theme";
import { useTasks } from "../context/TasksContext";
import { formatDueDate, isOverdue, isToday } from "../utils/date";
import Checkbox from "./Checkbox";

// A single task row. Renders its subtasks (recursively, one level shown
// expandable) and exposes edit / add-subtask / delete actions.
const TaskItem = ({
  task,
  depth = 0,
  onEdit,
  onAddSubtask,
  hideMeta,
  renderSubtasks = true,
}) => {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const [expanded, setExpanded] = useState(true);

  const subtasks = tasks.filter((t) => t.parentId === task.id);
  const doneCount = subtasks.filter((s) => s.completed).length;
  const hasSubtasks = subtasks.length > 0;

  const due = task.dueDate;
  const overdue = !task.completed && isOverdue(due);

  return (
    <View>
      <View style={[styles.row, { paddingLeft: 16 + depth * 26 }]}>
        <Checkbox
          completed={task.completed}
          priority={task.priority}
          onPress={() => toggleTask(task.id)}
        />

        <TouchableOpacity
          style={styles.body}
          activeOpacity={0.6}
          onPress={() => onEdit && onEdit(task)}
        >
          <Text
            style={[styles.title, task.completed && styles.titleDone]}
            numberOfLines={2}
          >
            {task.title}
          </Text>
          {!!task.description && (
            <Text style={styles.desc} numberOfLines={1}>
              {task.description}
            </Text>
          )}

          {/* Metadata line */}
          <View style={styles.meta}>
            {!!due && !hideMeta && (
              <View style={styles.metaItem}>
                <Ionicons
                  name="calendar-outline"
                  size={12}
                  color={overdue ? colors.overdue : isToday(due) ? colors.success : colors.textMuted}
                />
                <Text
                  style={[
                    styles.metaText,
                    overdue && { color: colors.overdue },
                    isToday(due) && { color: colors.success },
                  ]}
                >
                  {formatDueDate(due)}
                </Text>
              </View>
            )}
            {!!task.recurrence && (
              <View style={styles.metaItem}>
                <Ionicons name="repeat" size={12} color={colors.primary} />
              </View>
            )}
            {hasSubtasks && (
              <TouchableOpacity
                style={styles.metaItem}
                onPress={() => setExpanded((e) => !e)}
              >
                <Ionicons
                  name="git-branch-outline"
                  size={12}
                  color={colors.textMuted}
                />
                <Text style={styles.metaText}>
                  {doneCount}/{subtasks.length}
                </Text>
                <Ionicons
                  name={expanded ? "chevron-up" : "chevron-down"}
                  size={12}
                  color={colors.textMuted}
                />
              </TouchableOpacity>
            )}
          </View>
        </TouchableOpacity>

        {/* Quick actions */}
        <TouchableOpacity
          onPress={() => onAddSubtask && onAddSubtask(task)}
          hitSlop={hit}
          style={styles.action}
        >
          <Ionicons name="add" size={20} color={colors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => deleteTask(task.id)}
          hitSlop={hit}
          style={styles.action}
        >
          <Ionicons name="trash-outline" size={18} color={colors.textLight} />
        </TouchableOpacity>
      </View>

      {/* Subtasks */}
      {renderSubtasks && hasSubtasks && expanded &&
        subtasks.map((sub) => (
          <TaskItem
            key={sub.id}
            task={sub}
            depth={depth + 1}
            onEdit={onEdit}
            onAddSubtask={onAddSubtask}
          />
        ))}
    </View>
  );
};

const hit = { top: 8, bottom: 8, left: 6, right: 6 };

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingRight: 12,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  body: { flex: 1, marginLeft: 12 },
  title: { fontSize: 15, color: colors.text, lineHeight: 20 },
  titleDone: { textDecorationLine: "line-through", color: colors.textLight },
  desc: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  meta: { flexDirection: "row", alignItems: "center", marginTop: 5, gap: 12 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 3 },
  metaText: { fontSize: 12, color: colors.textMuted },
  action: { padding: 6, marginTop: 2 },
});

export default TaskItem;
