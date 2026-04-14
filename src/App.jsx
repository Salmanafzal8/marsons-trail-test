import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layout";
import ProgressSection from "./components/ProgressSection";
import ProjectsPanel from "./components/ProjectsPanel";
import LeaderboardPanel from "./components/LeaderboardPanel";

function AppContent() {
  return (
    <Layout>
      <div className="flex flex-col gap-3 sm:gap-4 md:gap-6 p-3 sm:p-4 md:p-6 lg:p-4 lg:flex-1 lg:min-h-0 overflow-visible">
        <div className="shrink-0">
          <ProgressSection />
        </div>
        <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 lg:grid-cols-[1.2fr_1fr] lg:flex-1 lg:min-h-0">
          <ProjectsPanel />
          <LeaderboardPanel />
        </div>
      </div>
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
