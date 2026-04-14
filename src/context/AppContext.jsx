import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  fetchLeaderboard,
  fetchProjects,
  fetchUser,
  submitNotes,
} from "../api/mockApi";
const AppContext = createContext(null);
export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState({
    user: false,
    projects: false,
    leaderboard: false,
    submit: false,
  });
  const [error, setError] = useState({
    user: "",
    projects: "",
    leaderboard: "",
    submit: "",
  });
  const [successMessage, setSuccessMessage] = useState("");
  const loadUser = useCallback(async () => {
    setLoading((state) => ({ ...state, user: true }));
    setError((state) => ({ ...state, user: "" }));
    try {
      const data = await fetchUser();
      setUser(data);
    } catch (err) {
      setError((state) => ({ ...state, user: err.message }));
    } finally {
      setLoading((state) => ({ ...state, user: false }));
    }
  }, []);
  const loadProjects = useCallback(async () => {
    setLoading((state) => ({ ...state, projects: true }));
    setError((state) => ({ ...state, projects: "" }));
    try {
      const data = await fetchProjects();
      setProjects(data);
      setSelectedProject(data[0] || null);
    } catch (err) {
      setError((state) => ({ ...state, projects: err.message }));
    } finally {
      setLoading((state) => ({ ...state, projects: false }));
    }
  }, []);
  const loadLeaderboard = useCallback(async () => {
    setLoading((state) => ({ ...state, leaderboard: true }));
    setError((state) => ({ ...state, leaderboard: "" }));
    try {
      const data = await fetchLeaderboard();
      setLeaderboard(data);
    } catch (err) {
      setError((state) => ({ ...state, leaderboard: err.message }));
    } finally {
      setLoading((state) => ({ ...state, leaderboard: false }));
    }
  }, []);
  useEffect(() => {
    loadUser();
    loadProjects();
    loadLeaderboard();
  }, [loadLeaderboard, loadProjects, loadUser]);
  const submitNote = useCallback(
    async (text) => {
      if (!selectedProject) return;
      setLoading((state) => ({ ...state, submit: true }));
      setError((state) => ({ ...state, submit: "" }));
      setSuccessMessage("");
      try {
        const note = await submitNotes({ projectId: selectedProject.id, text });
        setNotes((state) => [note, ...state]);
        setSuccessMessage("Note sent successfully");
      } catch (err) {
        setError((state) => ({ ...state, submit: err.message }));
      } finally {
        setLoading((state) => ({ ...state, submit: false }));
      }
    },
    [selectedProject],
  );

  useEffect(() => {
    if (!successMessage) return;
    const t = setTimeout(() => setSuccessMessage(""), 3000);
    return () => clearTimeout(t);
  }, [successMessage]);
  const value = useMemo(
    () => ({
      user,
      projects,
      leaderboard,
      selectedProject,
      activeMenu,
      sidebarOpen,
      notes,
      loading,
      error,
      successMessage,
      setSelectedProject,
      setActiveMenu,
      setSidebarOpen,
      submitNote,
    }),
    [
      activeMenu,
      error,
      leaderboard,
      loading,
      notes,
      projects,
      selectedProject,
      sidebarOpen,
      successMessage,
      submitNote,
      user,
    ],
  );
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppContext() {
  return useContext(AppContext);
}
