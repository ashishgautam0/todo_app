import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/theme";
import { useTasks } from "../context/TasksContext";

const PALETTE = [
  "#db4c3f",
  "#eb8909",
  "#7ecc49",
  "#246fe0",
  "#af38eb",
  "#6accbc",
  "#e05194",
  "#808080",
];

const ProjectsScreen = ({ onOpenProject }) => {
  const { projects, tasks, addProject, deleteProject } = useTasks();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState(PALETTE[3]);

  const openTaskCount = (projectId) =>
    tasks.filter((t) => t.projectId === projectId && !t.completed).length;

  const create = () => {
    if (!name.trim()) return;
    addProject(name, color);
    setName("");
    setColor(PALETTE[3]);
    setAdding(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Projects</Text>
      </View>

      <FlatList
        data={projects}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => onOpenProject(item.id)}
          >
            <View style={[styles.dot, { backgroundColor: item.color }]} />
            <Text style={styles.projectName}>{item.name}</Text>
            <Text style={styles.count}>{openTaskCount(item.id)}</Text>
            {!item.isDefault && (
              <TouchableOpacity
                onPress={() => deleteProject(item.id)}
                hitSlop={hit}
                style={styles.del}
              >
                <Ionicons name="trash-outline" size={18} color={colors.textLight} />
              </TouchableOpacity>
            )}
            <Ionicons name="chevron-forward" size={18} color={colors.textLight} />
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setAdding(true)}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>

      {/* Add-project modal */}
      <Modal visible={adding} transparent animationType="fade" onRequestClose={() => setAdding(false)}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={() => setAdding(false)}>
          <TouchableOpacity activeOpacity={1} style={styles.sheet}>
            <Text style={styles.sheetTitle}>New project</Text>
            <TextInput
              style={styles.input}
              placeholder="Project name"
              placeholderTextColor={colors.textLight}
              value={name}
              onChangeText={setName}
              autoFocus
            />
            <View style={styles.palette}>
              {PALETTE.map((c) => (
                <TouchableOpacity
                  key={c}
                  onPress={() => setColor(c)}
                  style={[
                    styles.swatch,
                    { backgroundColor: c },
                    color === c && styles.swatchActive,
                  ]}
                />
              ))}
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => setAdding(false)}>
                <Text style={styles.cancel}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={create}
                disabled={!name.trim()}
                style={[styles.createBtn, !name.trim() && { opacity: 0.5 }]}
              >
                <Text style={styles.createText}>Create</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const hit = { top: 8, bottom: 8, left: 8, right: 8 };

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  title: { fontSize: 26, fontWeight: "800", color: colors.text },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dot: { width: 14, height: 14, borderRadius: 7, marginRight: 14 },
  projectName: { flex: 1, fontSize: 16, color: colors.text },
  count: { fontSize: 14, color: colors.textMuted, marginRight: 10 },
  del: { padding: 4, marginRight: 6 },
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
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 24,
  },
  sheet: { backgroundColor: colors.surface, borderRadius: 14, padding: 18 },
  sheetTitle: { fontSize: 18, fontWeight: "700", color: colors.text, marginBottom: 14 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
    marginBottom: 16,
  },
  palette: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 20 },
  swatch: { width: 30, height: 30, borderRadius: 15 },
  swatchActive: { borderWidth: 3, borderColor: colors.text },
  actions: { flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: 20 },
  cancel: { color: colors.textMuted, fontSize: 15 },
  createBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  createText: { color: "#fff", fontWeight: "600", fontSize: 15 },
});

export default ProjectsScreen;
