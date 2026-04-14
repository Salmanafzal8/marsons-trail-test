import { useAppContext } from "../context/AppContext";
import {
  LayoutDashboard,
  FolderOpen,
  Settings,
  User,
  LogOut,
  X,
} from "lucide-react";
import logo from "../assets/logo.png";

const navItems = [
// ... (omitting for brevity in TargetContent matching)
  {
    key: "projects",
    label: "Projects",
    icon: FolderOpen,
  },
  {
    key: "settings",
    label: "Settings",
    icon: Settings,
  },
  {
    key: "profile",
    label: "Profile",
    icon: User,
  },
];

export default function Sidebar({ onClose }) {
  const { activeMenu, setActiveMenu } = useAppContext();

  const handleNavClick = (key) => {
    setActiveMenu(key);
    if (window.innerWidth < 1024) {
      onClose?.();
    }
  };

  const handleLogout = () => {
    window.history.back();
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex items-center justify-between px-3 py-4 md:px-4 md:py-5 lg:hidden">
        <img
          className="h-auto w-32 md:w-40 max-w-full"
          src={logo}
          alt="Logo"
        />
        <button
          onClick={onClose}
          className="p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      <div className="hidden lg:block px-3 md:px-4 py-3 md:py-4">
        <img
          className="h-auto w-48 md:w-60 max-w-full"
          src={logo}
          alt="Logo"
        />
      </div>

      <div className="rounded-tr-2xl md:rounded-tr-3xl lg:rounded-tr-[56px] bg-linear-to-b from-[#0056D2] to-[#003BA3] p-3 md:p-4 lg:p-6 shadow-2xl flex-1 flex flex-col overflow-hidden">
        <div className="flex h-full flex-col justify-between gap-1 text-white overflow-y-auto">
          <div className="bg-[#15242B] flex justify-center py-2 md:py-3 lg:py-4 md:mb-2 !text-center text-white shadow-lg shadow-cyan-500/20 flex w-full items-center gap-2 md:gap-3 rounded-xl px-2 md:px-5 text-xs md:text-sm lg:text-base font-semibold transition">
            Dashboard
          </div>
          <div className="space-y-2 overflow-y-auto flex-1">
            {navItems.map((item) => {
              const active = activeMenu === item.key;
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item.key)}
                  className={`flex w-full items-center cursor-pointer gap-2 md:gap-3 lg:gap-4 rounded-full md:rounded-2xl lg:rounded-3xl px-2 md:px-4 lg:px-5 py-2 md:py-3 lg:py-4 text-left text-xs md:text-sm lg:text-base font-semibold transition ${
                    active
                      ? "bg-white/10 text-cyan-100 text-white shadow-lg shadow-cyan-500/20"
                      : "text-cyan-100 hover:bg-white/10"
                  }`}
                >
                  <Icon
                    size={18}
                    className="shrink-0 text-white md:size-[20] lg:size-[22]"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 cursor-pointer rounded-full md:rounded-2xl lg:rounded-full bg-white px-3 md:px-6 lg:px-8 py-2 md:py-3 lg:py-4 text-xs md:text-sm lg:text-base font-bold text-red-500 transition hover:bg-red-50"
            >
            <LogOut size={16} className="md:size-[18] lg:size-[18]" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
