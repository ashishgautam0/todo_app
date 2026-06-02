import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

import { TasksProvider } from "./context/TasksContext";
import { colors } from "./styles/theme";
import TodayScreen from "./screens/TodayScreen";
import UpcomingScreen from "./screens/UpcomingScreen";
import ProjectsTab from "./screens/ProjectsTab";
import CompletedScreen from "./screens/CompletedScreen";

const Tab = createBottomTabNavigator();

const ICONS = {
  Today: ["today", "today-outline"],
  Upcoming: ["calendar", "calendar-outline"],
  Projects: ["folder", "folder-outline"],
  Completed: ["checkmark-circle", "checkmark-circle-outline"],
};

const App = () => (
  <TasksProvider>
    <StatusBar style="dark" />
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            const [on, off] = ICONS[route.name] || ["ellipse", "ellipse-outline"];
            return (
              <Ionicons name={focused ? on : off} size={size} color={color} />
            );
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
        })}
      >
        <Tab.Screen name="Today" component={TodayScreen} />
        <Tab.Screen name="Upcoming" component={UpcomingScreen} />
        <Tab.Screen name="Projects" component={ProjectsTab} />
        <Tab.Screen name="Completed" component={CompletedScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  </TasksProvider>
);

export default App;
