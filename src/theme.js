export const designSystem = {
  colors: {
    primary: {
      main: "#1e40af",
      light: "#3b82f6",
      lighter: "#60a5fa",
      dark: "#1e3a8a",
    },
    secondary: {
      main: "#fbbf24",
      light: "#fcd34d",
      dark: "#f59e0b",
    },
    status: {
      success: "#10b981",
      error: "#ef4444",
      warning: "#f59e0b",
      info: "#3b82f6",
    },
    neutral: {
      white: "#ffffff",
      bg: "#f5f5f5",
      border: "#d1d5db",
      text: "#1f2937",
      textLight: "#6b7280",
    },
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    xxl: "3rem",
  },
  borderRadius: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  },
  typography: {
    h1: { fontSize: "2.25rem", fontWeight: 700 },
    h2: { fontSize: "1.875rem", fontWeight: 700 },
    h3: { fontSize: "1.5rem", fontWeight: 700 },
    body: { fontSize: "1rem", fontWeight: 400 },
    small: { fontSize: "0.875rem", fontWeight: 500 },
  },
};

export const sidebarItems = [
  { key: "dashboard", label: "Dashboard", icon: "📊" },
  { key: "announcements", label: "Bacheca annunci", icon: "📋" },
  { key: "simulator", label: "Simulatore", icon: "🧪" },
  { key: "archived", label: "Simulazioni archiviate", icon: "📦" },
];

export const animations = {
  slideIn: "slide-in 0.3s ease-out",
  fadeIn: "fade-in 0.3s ease-out",
  pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
  bounce: "bounce 1s infinite",
};
