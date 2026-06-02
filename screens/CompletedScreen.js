import React from "react";
import { useTasks } from "../context/TasksContext";
import TaskListView from "../components/TaskListView";

const CompletedScreen = () => {
  const { tasks } = useTasks();

  const completed = tasks
    .filter((t) => t.completed)
    .sort((a, b) => new Date(b.completedAt || 0) - new Date(a.completedAt || 0));

  return (
    <TaskListView
      title="Completed"
      subtitle={completed.length ? `${completed.length} done` : ""}
      tasks={completed}
      flat
      showAdd={false}
      emptyIcon="trophy-outline"
      emptyText="No completed tasks yet. Get going!"
    />
  );
};

export default CompletedScreen;
