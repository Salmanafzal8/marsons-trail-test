import { useAppContext } from "../context/AppContext";
export default function Header() {
  const { user, loading, error } = useAppContext();
  return (
    <header className="flex items-center justify-between w-full bg-white px-4 md:px-6 lg:px-8 py-4 gap-4">
      <div className="flex-1 min-w-0">
        <h2 className="text-lg sm:text-xl md:text-2xl text-black font-medium truncate">
          Ciao, {loading.user ? "there" : user?.name || "User"}!
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-gray-500 mt-1 truncate">
          Inizia la giornata con un nuovo corso!
        </p>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="relative flex items-center rounded-full bg-blue-500 shadow-xl shrink-0 h-10 pr-6">
          <div className="flex items-center justify-center bg-yellow-400 rounded-full h-10 px-2 z-10">
            <span className="text-[14px] pl-16 md:text-[28px] font-[900] text-[#1A202C]">
              {loading.user ? "..." : user?.points}
            </span>
            <img
              className="w-10 h-10"
              src="/src/assets/headlogo.png"
              alt="coin image"
            />
          </div>
        </div>
      </div>
      <div className="hidden md:flex items-center shrink-0 flex-1 justify-end">
        <img
          src={user?.avatar}
          alt="avatar"
          className="h-10 sm:h-12 md:h-14 w-10 sm:w-12 md:w-14 rounded-full object-cover border-2 border-gray-200"
        />
      </div>
      {error.user ? (
        <p className="text-xs sm:text-sm text-red-500">
          Unable to load profile
        </p>
      ) : null}
    </header>
  );
}
