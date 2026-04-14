import { useAppContext } from "../context/AppContext";
import doctor from "../assets/doctor.png";
import doctor2 from "../assets/appendicamice 3.png";

export default function ProgressSection() {
  const { user } = useAppContext();

  const startXP = 500;
  const endXP = 800;
  const currentXP = user?.xp ?? 650;
  const progress = ((currentXP - startXP) / (endXP - startXP)) * 100;
  return (
    <section className="bg-gradient-to-r from-[#D1E9FF] via-[#8BBDF9] to-[#0E69D0] rounded-lg md:rounded-[10px] px-2 md:px-4 py-4 md:py-6 overflow-hidden relative">
      <div className="relative z-10 flex flex-col gap-4 md:gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <div className="flex h-20 md:h-32 w-20 md:w-28 items-center justify-center text-4xl md:text-5xl backdrop-blur-sm">
            <img
              src={doctor}
              alt="doctor"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <style>{`
    @keyframes stripeSlide {
      0% { background-position: 0 0; }
      100% { background-position: 48px 0; }
    }
    @keyframes fillIn {
      from { width: 0%; }
      to { width: ${Math.min(progress, 100)}%; }
    }
    @keyframes floatBob {
      0%, 100% { transform: translateX(50%) translateY(0px); }
      50% { transform: translateX(50%) translateY(-4px); }
    }
    @keyframes glowPulse {
      0%, 100% { box-shadow: 0 0 6px 2px rgba(251,191,36,0.4); }
      50% { box-shadow: 0 0 16px 6px rgba(251,191,36,0.75); }
    }
    @keyframes fadeSlideDown {
      from { opacity: 0; transform: translateX(50%) translateY(-10px); }
      to   { opacity: 1; transform: translateX(50%) translateY(0px); }
    }
    .stripe-bar {
      animation:
        fillIn 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards,
        stripeSlide 0.6s linear infinite,
        glowPulse 2s ease-in-out infinite;
      background-size: 48px 100%;
    }
    .tooltip-bob {
      animation:
        fadeSlideDown 0.8s ease 1s both,
        floatBob 2.5s ease-in-out 1.8s infinite;
    }
  `}</style>

          <div className="relative h-10 w-full rounded-full bg-blue-200/50 p-1">
            <div
              className="h-full rounded-full relative stripe-bar"
              style={{
                width: `${Math.min(progress, 100)}%`,
                backgroundImage:
                  "repeating-linear-gradient(110deg, #FCD34D 0px, #FCD34D 12px, #FBBF24 12px, #FBBF24 24px)",
              }}
            >
              <div className="absolute -top-11 right-0 flex flex-col items-center z-20 tooltip-bob">
                <div className="bg-white mt-1 text-blue-500 text-xs font-bold px-3 py-1 rounded-lg shadow-md whitespace-nowrap">
                  {currentXP} XP
                </div>
                <div className="rounded-full p-1 bg-white">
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

            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-600">
              {endXP} XP
            </div>
          </div>
        </div>
        <div className="hidden sm:flex h-20 md:h-28 w-20 md:w-28 items-center justify-center rounded-full bg-white/20 text-4xl md:text-5xl backdrop-blur-sm shrink-0">
          <img
            src={doctor2}
            alt="doctor2"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
