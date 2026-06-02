// Central design tokens for the Todoist-style clone.
export const colors = {
  primary: "#db4c3f", // Todoist red
  primaryDark: "#b8392e",
  background: "#fafafa",
  surface: "#ffffff",
  border: "#ececec",
  text: "#202020",
  textMuted: "#808080",
  textLight: "#a0a0a0",
  success: "#058527",
  overdue: "#db4c3f",

  // Priority colors (P1 highest -> P4 none)
  p1: "#d1453b",
  p2: "#eb8909",
  p3: "#246fe0",
  p4: "#b0b0b0",
};

export const priorityColor = (priority) => {
  switch (priority) {
    case 1:
      return colors.p1;
    case 2:
      return colors.p2;
    case 3:
      return colors.p3;
    default:
      return colors.p4;
  }
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export default { colors, priorityColor, spacing };
