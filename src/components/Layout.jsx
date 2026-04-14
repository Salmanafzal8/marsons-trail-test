import { useAppContext } from "../context/AppContext";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout({ children }) {
  const { sidebarOpen, setSidebarOpen, successMessage } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-50">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          role="presentation"
        />
      )}

      <div className="flex h-screen overflow-hidden">
        <aside
          className={`fixed left-0 top-0 h-screen w-64 shrink-0 bg-white shadow-lg transition-all duration-300 ease-in-out z-40 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:block overflow-y-auto`}
        >
          <Sidebar onClose={() => setSidebarOpen(false)} />
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

          <div className="flex-1 flex flex-col overflow-y-auto scrollbar-blue">{children}</div>
        </main>
      </div>

      <div
        className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 ${
          successMessage
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        {successMessage}
      </div>
    </div>
  );
}
