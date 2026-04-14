import { useAppContext } from "../context/AppContext";

export default function ProgressSection() {
  const { user } = useAppContext();
  // const progress = user?.progress || 0;

  const startXP = 500;
  const endXP = 800;
  const currentXP = user?.xp ?? 650;
  const progress = ((currentXP - startXP) / (endXP - startXP)) * 100;
  return (
    <section className="bg-gradient-to-r from-[#D1E9FF] via-[#8BBDF9] to-[#0E69D0] rounded-lg md:rounded-[10px] px-2 md:px-4 py-4 md:py-0 overflow-hidden relative">
      <div className="relative z-10 flex flex-col gap-4 md:gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <div className="flex h-20 md:h-32 w-20 md:w-28 items-center justify-center text-4xl md:text-5xl backdrop-blur-sm">
            <img
              src="/src/assets/doctor.png"
              alt="doctor"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="relative h-10 w-full rounded-full bg-blue-200/50 p-1">
            <div
              className="h-full rounded-full transition-all duration-1000 relative"
              style={{
                width: `${Math.min(progress, 100)}%`,
                backgroundImage:
                  "repeating-linear-gradient(110deg, #FCD34D 0px, #FCD34D 12px, #FBBF24 12px, #FBBF24 24px)",
              }}
            >
              <div className="absolute -top-11 right-0 translate-x-1/2 flex flex-col items-center z-10">
                <div className="bg-white text-blue-500 text-xs font-bold px-3 py-1 rounded-lg shadow-md whitespace-nowrap">
                  {currentXP} XP
                </div>
                <div className="p-0.5 bg-white rounded-full mb-2">
                  <div className=" w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shadow-md">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full px-3 py-0.5 text-xs font-bold text-gray-500 z-10">
              {startXP} XP
            </div>

            <div className="absolute right-6 top-2 text-gray-600 font-black text-sm opacity-60">
              {endXP} XP
            </div>
          </div>
        </div>
        <div className="hidden sm:flex h-20 md:h-28 w-20 md:w-28 items-center justify-center rounded-full bg-white/20 text-4xl md:text-5xl backdrop-blur-sm shrink-0">
          <img
            src="/src/assets/appendicamice 3.png"
            alt="doctor2"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
