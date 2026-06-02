import React, { useState } from "react";
import ProjectsScreen from "./ProjectsScreen";
import ProjectDetailScreen from "./ProjectDetailScreen";

// Switches between the project list and a single project's detail view
// using local state (no extra navigation dependency needed).
const ProjectsTab = () => {
  const [selected, setSelected] = useState(null);

  if (selected) {
    return (
      <ProjectDetailScreen
        projectId={selected}
        onBack={() => setSelected(null)}
      />
    );
  }
  return <ProjectsScreen onOpenProject={setSelected} />;
};

export default ProjectsTab;
