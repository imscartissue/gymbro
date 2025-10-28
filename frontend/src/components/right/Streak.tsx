import { Flame } from "lucide-react";

const Streak = () => {
  // later this will come from backend
  const currentStreak = 7;

  return (
    <div className="bg-gray-100 p-4 rounded-xl shadow-sm flex items-center gap-3">
      <Flame className="text-red-500 w-6 h-6" />
      <div>
        <p className="font-semibold text-gray-800">Current Streak</p>
        <p className="text-lg font-bold text-red-500">{currentStreak} days</p>
      </div>
    </div>
  );
};

export default Streak;
