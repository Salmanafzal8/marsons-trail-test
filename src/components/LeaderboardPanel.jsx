import { memo, useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import { Crown } from "lucide-react";

const LeaderboardItem = memo(function LeaderboardItem({ rank, entry, index }) {
  return (
    <div
      className="bg-white rounded-lg md:rounded-[18px] py-2 md:py-3 px-4 md:px-6 flex items-center justify-between shadow-md shrink-0 transition-all duration-300 hover:shadow-xl hover:scale-100 hover:-translate-y-1 cursor-pointer lb-item"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <div className="w-4 md:w-5 h-4 md:h-5 mr-1 md:mr-2 flex items-center justify-center rounded-full border border-yellow-500 text-[8px] md:text-[10px] font-bold text-yellow-600 shrink-0">
          {rank}
        </div>
        <div className="relative shrink-0">
          {rank === 1 && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 animate-bounce">
              <Crown
                size={14}
                className="text-yellow-500 fill-yellow-400 drop-shadow-sm"
              />
            </div>
          )}
          <img
            src={entry.avatar}
            alt={entry.name}
            className={`w-5 md:w-6 h-5 md:h-6 bg-yellow-400 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-110 ${
              rank === 1 ? "ring-2 ring-yellow-400 ring-offset-1" : ""
            }`}
          />
        </div>
        <div className="min-w-0">
          <p className="text-[12px] md:text-[14px] font-black text-gray-800 truncate">
            {entry.name}
          </p>
          <div className="flex text-[6px] md:text-[7px] text-yellow-500 mt-0.5 gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-yellow-400">
                ⭐
              </span>
            ))}
          </div>
        </div>
      </div>
      <span className="text-[10px] md:text-[12px] font-medium text-[#D0BD46] shrink-0 ml-2">
        {entry.score}
      </span>
    </div>
  );
});

export default function LeaderboardPanel() {
  const { leaderboard, loading, error } = useAppContext();

  const sorted = useMemo(
    () => [...leaderboard].sort((a, b) => b.score - a.score),
    [leaderboard],
  );

  const topUser = sorted[0];

  return (
    <section className="rounded-2xl md:rounded-3xl bg-gradient-to-br from-indigo-950 to-blue-900 pt-4 md:pt-8 pb-4 md:pb-6 text-white flex flex-col h-80 md:h-auto md:min-h-[450px] lg:h-full lg:min-h-[500px] lg:flex-1 min-h-0 overflow-hidden">
      <div className="mb-4 md:mb-4 border-[1px] m-1 md:m-0 border-[#F3A222] rounded-xl md:rounded-none px-8 xl:px-28  text-center shrink-0">
        <h3 className="text-base w-full text-center p-2 md:p-4 flex items-center justify-center text-md md:text-3xl font-[500] text-white tracking-[0.1em] uppercase">
          Leaderboard
        </h3>
      </div>

      {loading.leaderboard ? (
        <div className="space-y-2 md:space-y-4 p-4 md:p-6 flex-1">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-16 md:h-20 rounded-lg md:rounded-2xl bg-white/20 animate-pulse"
            />
          ))}
        </div>
      ) : error.leaderboard ? (
        <p className="rounded-lg md:rounded-2xl bg-red-400/20 p-3 md:p-5 text-xs md:text-sm text-red-100 m-4 md:m-6">
          Unable to load leaderboard
        </p>
      ) : (
        <>
          <style>{`
            @keyframes lbSlideUp {
              from { opacity: 0; transform: translateY(14px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            .lb-item {
              opacity: 0;
              animation: lbSlideUp 0.35s ease forwards;
            }
          `}</style>
          <div className="p-4 md:p-2 lg:flex-1 min-h-0 flex flex-col gap-2 md:gap-4">
            {topUser && <LeaderboardItem rank={1} entry={topUser} index={0} />}
            <div className="h-48 md:h-72 lg:h-auto space-y-2 md:space-y-3 lg:flex-1 min-h-0 overflow-y-auto pr-1 md:pr-2 scrollbar-blue">
              {sorted.slice(1).map((entry, index) => (
                <LeaderboardItem key={entry.id} rank={index + 2} entry={entry} index={index + 1} />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
