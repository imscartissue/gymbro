import NavMenu from "./NavMenu";
import MiniCoachCard from "./MiniCoachCard";

const LeftSidebar = () => {
  return (
    <aside className="w-full flex flex-col gap-4">
      <NavMenu />
      <MiniCoachCard />
    </aside>
  );
};

export default LeftSidebar;
