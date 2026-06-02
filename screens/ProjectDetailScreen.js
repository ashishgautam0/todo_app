import React from "react";
import { useTasks } from "../context/TasksContext";
import TaskListView from "../components/TaskListView";

// Shows a project's tasks hierarchically (top-level tasks with nested subtasks).
const ProjectDetailScreen = ({ projectId, onBack }) => {
  const { tasks, projects } = useTasks();
  const project = projects.find((p) => p.id === projectId);

  // Only top-level tasks here; TaskItem renders the subtasks beneath them.
  const topLevel = tasks.filter(
    (t) => t.projectId === projectId && !t.parentId && !t.completed
  );
  const completedCount = tasks.filter(
    (t) => t.projectId === projectId && t.completed
  ).length;

  return (
    <TaskListView
      title={project?.name || "Project"}
      subtitle={
        topLevel.length
          ? `${topLevel.length} task${topLevel.length > 1 ? "s" : ""}`
          : completedCount
          ? `All ${completedCount} done 🎉`
          : "No tasks yet"
      }
      tasks={topLevel}
      onBack={onBack}
      newTaskDefaults={{ projectId }}
      emptyText="No tasks in this project. Add one!"
    />
  );
};

export default ProjectDetailScreen;
