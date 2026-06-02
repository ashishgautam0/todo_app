import React from "react";
import { useTasks } from "../context/TasksContext";
import { isToday, isOverdue, formatDueDate } from "../utils/date";
import TaskListView from "../components/TaskListView";

// Today = everything due today or earlier (overdue) and not yet done.
const TodayScreen = () => {
  const { tasks } = useTasks();

  const due = tasks
    .filter(
      (t) => !t.completed && t.dueDate && (isToday(t.dueDate) || isOverdue(t.dueDate))
    )
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  const overdueCount = due.filter((t) => isOverdue(t.dueDate)).length;
  const subtitle = due.length
    ? `${due.length} task${due.length > 1 ? "s" : ""}` +
      (overdueCount ? ` · ${overdueCount} overdue` : "")
    : "All clear";

  return (
    <TaskListView
      title="Today"
      subtitle={subtitle}
      tasks={due}
      flat
      newTaskDefaults={{ dueDate: new Date().toISOString() }}
      emptyText="Nothing due today. Enjoy! 🎉"
    />
  );
};

export default TodayScreen;
