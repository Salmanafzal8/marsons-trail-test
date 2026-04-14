import { Suspense, lazy, useState } from "react";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProgressSection from "./components/ProgressSection";
import ProjectsPanel from "./components/ProjectsPanel";
import LeaderboardPanel from "./components/LeaderboardPanel";
function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Mobile Hamburger Menu */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-3 md:top-4 left-3 md:left-4 z-50 lg:hidden p-2 md:p-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
        aria-label="Toggle sidebar"
      >
        <svg
          className="w-5 h-5 md:w-6 md:h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="mx-auto flex h-screen w-full max-w-[1600px] flex-col gap-3 lg:gap-6 lg:flex-row px-3 md:px-4 lg:px-0">
        {/* Sidebar */}
        <aside
          className={`fixed left-0 top-0 h-screen w-full max-w-[280px] shrink-0 bg-white transition-transform duration-300 ease-in-out z-40 lg:static lg:translate-x-0 lg:h-screen ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:block`}
        >
          <Sidebar />
        </aside>

        <main className="flex-1 h-screen rounded-2xl md:rounded-3xl pt-16 lg:pt-0 overflow-hidden lg:overflow-visible flex flex-col">
          <Header />
          <div className="p-2 md:p-3 lg:p-4 flex flex-col gap-4 md:gap-6 flex-1 min-h-0 overflow-hidden">
            <ProgressSection />
            <div className="grid gap-4 md:gap-6 grid-cols-1 lg:grid-cols-[1.2fr_1fr] flex-1 min-h-0 overflow-hidden">
              <ProjectsPanel />
              <div className="flex flex-col gap-4 md:gap-4 min-h-0 flex-1">
                <LeaderboardPanel />
                <Suspense
                  fallback={
                    <div className="rounded-2xl md:rounded-3xl bg-white p-4 md:p-6 text-gray-400 shadow-lg flex-1">
                      Loading editor...
                    </div>
                  }
                >
                  {" "}
                </Suspense>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
