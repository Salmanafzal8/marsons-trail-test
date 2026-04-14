import { useAppContext } from "../context/AppContext";
import { Menu, X } from "lucide-react";
import headlogo from "../assets/headlogo.png";

export default function Header({ onMenuClick }) {
  const { user, loading, error, sidebarOpen } = useAppContext();

  return (
    <header className="relative w-full bg-white px-4 md:px-6 lg:px-8 py-3 ">
      <div className="flex flex-col gap-2 md:hidden">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition-colors shrink-0"
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            {sidebarOpen ? (
              <X className="w-5 h-5 text-gray-700" />
            ) : (
              <Menu className="w-5 h-5 text-gray-700" />
            )}
          </button>
          <div className="flex-1 min-w-0">
            <h2 className=" text-2xl md:text-base font-semibold text-gray-900 truncate leading-tight">
              Hello, {loading.user ? "there" : user?.name || "User"}!
            </h2>
            <p className="text-lg md:text-xs text-gray-500 mt-0.5">
              {loading.user ? "Loading..." : "Hope you're doing well!"}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pr-10 md:pr-0">
          <div className="relative flex items-center rounded-full bg-blue-500 shadow-xl shrink-0 h-10 pr-6">
            <div className="flex items-center justify-center bg-yellow-400 rounded-full h-10 px-2 z-10">
              <span className="text-[14px] pl-16 font-[900] text-[#1A202C]">
                {loading.user ? "..." : user?.points}
              </span>
              <img
                className="w-10 h-10"
                src={headlogo}
                alt="coin image"
              />
            </div>
          </div>
          <img
            src={user?.avatar || "https://via.placeholder.com/40"}
            alt="User avatar"
            className="h-10 w-10 rounded-full object-cover border-2 border-gray-200 shadow-sm"
          />
        </div>
      </div>

      <div className="hidden md:flex items-center justify-between gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition-colors shrink-0"
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          {sidebarOpen ? (
            <X className="w-5 h-5 text-gray-700" />
          ) : (
            <Menu className="w-5 h-5 text-gray-700" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl md:text-2xl text-gray-900 font-semibold truncate">
            Hello, {loading.user ? "there" : user?.name || "User"}!
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {loading.user ? "Loading..." : "Hope you're doing well!"}
          </p>
        </div>
        <div className="relative flex items-center rounded-full bg-blue-500 shadow-xl shrink-0 h-10 pr-6">
          <div className="flex items-center justify-center bg-yellow-400 rounded-full h-10 px-2 z-10">
            <span className="text-[14px] pl-16 md:text-[28px] font-[900] text-[#1A202C]">
              {loading.user ? "..." : user?.points}
            </span>
            <img
              className="w-10 h-10"
              src={headlogo}
              alt="coin image"
            />
          </div>
        </div>
        <img
          src={user?.avatar || "https://via.placeholder.com/40"}
          alt="User avatar"
          className="h-12 w-12 rounded-full object-cover border-2 border-gray-200 shadow-sm"
        />
      </div>

      {error.user && (
        <p className="absolute bottom-0 left-0 right-0 text-center text-xs text-red-500 bg-red-50 py-0.5">
          Unable to load profile
        </p>
      )}
    </header>
  );
}
