import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layout";
import ProgressSection from "./components/ProgressSection";
import ProjectsPanel from "./components/ProjectsPanel";
import LeaderboardPanel from "./components/LeaderboardPanel";

function AppContent() {
  return (
    <Layout>
      <div className="flex flex-col gap-3 sm:gap-4 md:gap-6 p-3 sm:p-4 md:p-6 lg:p-4 flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
        <ProgressSection />
        <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 lg:grid-cols-[1.2fr_1fr] flex-1 min-h-0 lg:overflow-hidden">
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
