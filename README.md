# Todoist Clone

A Todoist-style task manager built with **Expo / React Native**. It focuses on
two headline features — **recurring tasks** and **subtasks** — without any
natural-language parsing. You set dates, priorities and repeat rules through
simple structured pickers.

## Features

- **Tasks** with title, description, due date and **priority** (P1–P4, colour-coded).
- **Subtasks** — nest tasks under a parent with expand/collapse and a `done/total`
  progress indicator. Tap the `+` on any task to add a child.
- **Recurring tasks** — structured repeat rules (no NLP):
  - Daily / Weekly / Monthly / Yearly
  - "Every N" interval
  - Specific weekdays for weekly repeats
  - Completing a recurring task rolls its due date forward to the next
    occurrence instead of finishing it, and logs a completion count.
- **Projects** — organise tasks into colour-coded projects (Inbox is the default).
- **Smart views** via bottom tabs:
  - **Today** — tasks due today plus anything overdue.
  - **Upcoming** — future-scheduled tasks, sorted by date.
  - **Projects** — browse projects and drill into each one.
  - **Completed** — history of finished tasks.
- **Offline-first** — everything persists locally with AsyncStorage.

## Tech

- Expo SDK 52 / React Native 0.76
- React Navigation (bottom tabs)
- React Context for state, AsyncStorage for persistence
- No extra native modules — the calendar and pickers are custom-built.

## Project structure

```
App.js                     Navigation + providers
context/TasksContext.js    Global tasks/projects state + persistence
utils/date.js              Date helpers (formatting, comparisons)
utils/recurrence.js        Recurrence rules + next-occurrence logic
utils/storage.js           AsyncStorage wrapper
components/
  TaskListView.js          Shared list scaffold (header, FAB, modal)
  TaskItem.js              Task row with nested subtasks
  TaskModal.js             Create/edit task sheet
  Checkbox.js              Priority-tinted checkbox
  DatePicker.js            Custom calendar + quick picks
  PriorityPicker.js        P1–P4 selector
  RecurrencePicker.js      Structured repeat-rule editor
screens/
  TodayScreen.js
  UpcomingScreen.js
  ProjectsTab.js / ProjectsScreen.js / ProjectDetailScreen.js
  CompletedScreen.js
styles/theme.js            Design tokens (colours, spacing)
```

## Running

```bash
npm install
npm start        # then press i / a, or open in Expo Go
# or: npm run web / npm run ios / npm run android
```

## Data model

```js
Task {
  id, title, description,
  completed, completedAt, completedCount,
  priority,            // 1–4
  dueDate,             // ISO string | null
  projectId,
  parentId,            // null for top-level, parent id for subtasks
  recurrence,          // { freq, interval, weekdays[] } | null
  createdAt,
}

Project { id, name, color, isDefault? }
```
