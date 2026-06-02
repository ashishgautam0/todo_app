import React from "react";
import { useTasks } from "../context/TasksContext";
import { isToday, isOverdue } from "../utils/date";
import TaskListView from "../components/TaskListView";

// Upcoming = future-dated, incomplete tasks (after today).
const UpcomingScreen = () => {
  const { tasks } = useTasks();

  const upcoming = tasks
    .filter(
      (t) =>
        !t.completed &&
        t.dueDate &&
        !isToday(t.dueDate) &&
        !isOverdue(t.dueDate)
    )
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  return (
    <TaskListView
      title="Upcoming"
      subtitle={upcoming.length ? `${upcoming.length} scheduled` : "Nothing scheduled"}
      tasks={upcoming}
      flat
      emptyIcon="calendar-outline"
      emptyText="No upcoming tasks scheduled."
    />
  );
};

export default UpcomingScreen;
