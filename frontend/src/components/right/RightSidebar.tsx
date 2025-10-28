import Streak from "./Streak";
import Leaderboard from "./Leaderboard";
import BrosList from "./BrosList";

const RightSidebar = () => {
  return (
    <aside className="w-full flex flex-col gap-4">
      <Streak />
      <Leaderboard />
      <BrosList />
    </aside>
  );
};

export default RightSidebar;
