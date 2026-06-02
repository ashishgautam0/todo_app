import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { saveData, loadData } from "../utils/storage";
import { nextOccurrence } from "../utils/recurrence";

const TasksContext = createContext(null);

const TASKS_KEY = "todoist.tasks";
const PROJECTS_KEY = "todoist.projects";

const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

const DEFAULT_PROJECTS = [
  { id: "inbox", name: "Inbox", color: "#246fe0", isDefault: true },
];

export const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [loaded, setLoaded] = useState(false);

  // Load persisted state once.
  useEffect(() => {
    (async () => {
      const storedTasks = await loadData(TASKS_KEY);
      const storedProjects = await loadData(PROJECTS_KEY);
      if (storedTasks) setTasks(storedTasks);
      if (storedProjects && storedProjects.length)
        setProjects(storedProjects);
      setLoaded(true);
    })();
  }, []);

  // Persist whenever data changes (after initial load).
  useEffect(() => {
    if (loaded) saveData(TASKS_KEY, tasks);
  }, [tasks, loaded]);
  useEffect(() => {
    if (loaded) saveData(PROJECTS_KEY, projects);
  }, [projects, loaded]);

  const addTask = useCallback((data) => {
    const task = {
      id: uid(),
      title: data.title.trim(),
      description: data.description || "",
      completed: false,
      priority: data.priority || 4,
      dueDate: data.dueDate || null,
      projectId: data.projectId || "inbox",
      parentId: data.parentId || null,
      recurrence: data.recurrence || null,
      completedCount: 0,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    setTasks((prev) => [...prev, task]);
    return task.id;
  }, []);

  const updateTask = useCallback((id, changes) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...changes } : t))
    );
  }, []);

  // Deleting a task also removes its subtasks.
  const deleteTask = useCallback((id) => {
    setTasks((prev) =>
      prev.filter((t) => t.id !== id && t.parentId !== id)
    );
  }, []);

  // Toggle completion. Recurring tasks don't "complete" — they roll their
  // due date forward to the next occurrence and log a completion.
  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;

        if (!t.completed && t.recurrence) {
          const next = nextOccurrence(t.recurrence, t.dueDate || new Date());
          return {
            ...t,
            dueDate: next ? next.toISOString() : t.dueDate,
            completedCount: (t.completedCount || 0) + 1,
            completed: false,
          };
        }

        const completed = !t.completed;
        return {
          ...t,
          completed,
          completedAt: completed ? new Date().toISOString() : null,
        };
      })
    );
  }, []);

  const addProject = useCallback((name, color) => {
    const project = { id: uid(), name: name.trim(), color: color || "#246fe0" };
    setProjects((prev) => [...prev, project]);
    return project.id;
  }, []);

  const updateProject = useCallback((id, changes) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...changes } : p))
    );
  }, []);

  // Removing a project removes its tasks too (Inbox can't be deleted).
  const deleteProject = useCallback((id) => {
    if (id === "inbox") return;
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setTasks((prev) => prev.filter((t) => t.projectId !== id));
  }, []);

  const value = {
    tasks,
    projects,
    loaded,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    addProject,
    updateProject,
    deleteProject,
  };

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used within a TasksProvider");
  return ctx;
};
