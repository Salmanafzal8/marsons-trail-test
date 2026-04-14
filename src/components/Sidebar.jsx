import { useAppContext } from "../context/AppContext";
import {
  HiOutlineViewGrid,
  HiOutlineClipboardList,
  HiOutlineBeaker,
  HiOutlineArchive,
  HiOutlineArrowLeft,
} from "react-icons/hi";
const items = [
  { key: "dashboard", label: "Dashboard", icon: HiOutlineViewGrid },
  {
    key: "announcements",
    label: "Bacheca annunci",
    icon: HiOutlineClipboardList,
  },
  { key: "simulator", label: "Simulatore", icon: HiOutlineBeaker },
];
export default function Sidebar() {
  const { activeMenu, setActiveMenu } = useAppContext();
  return (
    <div className="h-full flex flex-col">
      <img
        className="h-auto w-48 md:w-60 m-3 md:m-4 mb-3 md:mb-5 max-w-full"
        src="/src/assets/logo.png"
        alt="Logo"
      />

      <div className="rounded-tr-[56px] bg-gradient-to-b bg-[#0056D2] p-4 md:p-6 shadow-2xl flex-1 flex flex-col overflow-hidden">
        <div className="flex h-full flex-col justify-between gap-1 text-white overflow-y-auto">
          <div className="bg-[#15242B] flex justify-center mt-6 md:mt-10 mb-6 md:mb-8 !text-center text-white shadow-lg shadow-cyan-500/20 flex w-full items-center gap-2 md:gap-4 rounded-xl px-3 md:px-5 py-3 md:py-4 text-sm md:text-base font-semibold transition">
            Dashboard
          </div>
          <div className="space-y-2 overflow-y-auto flex-1">
            {items.map((item) => {
              const active = activeMenu === item.key;
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveMenu(item.key)}
                  className={`flex w-full items-center gap-2 md:gap-4 rounded-3xl px-3 md:px-5 py-3 md:py-4 text-left text-sm md:text-base font-semibold transition ${
                    active
                      ? "bg-white/10 text-cyan-100 text-white shadow-lg shadow-cyan-500/20"
                      : "text-cyan-100 hover:bg-white/10"
                  }`}
                >
                  <Icon
                    size={22}
                    className="shrink-0 text-white md:size-[26]"
                  />
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <button className="flex items-center justify-center gap-2 md:gap-3 rounded-full bg-white px-4 md:px-8 py-3 md:py-4 text-sm md:text-base font-bold text-red-500 transition hover:bg-red-50">
            <HiOutlineArrowLeft size={18} className="md:size-[22]" />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
